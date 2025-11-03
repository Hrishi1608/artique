# main.py
import sqlalchemy
from sqlalchemy import create_engine, text
from fastapi import FastAPI, HTTPException, Form, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from passlib.context import CryptContext
import shutil
import os
from fastapi.staticfiles import StaticFiles

# --- 1. CONFIGURATION ---
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

DATABASE_URL = "postgresql://hrishimishra@localhost/artique_db" 
engine = create_engine(DATABASE_URL)
pwd_context = CryptContext(schemes=["argon2", "bcrypt"], deprecated="auto")
app = FastAPI()

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# --- 2. CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"], # Make sure this port is correct!
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 3. PYDANTIC MODELS ---

class ProductCreate(BaseModel):
    name: str
    price: int
    image_url: str
    artist_id: int

class ArtistLogin(BaseModel):
    username: str
    password: str

# --- 4. API ENDPOINTS ---

@app.get("/")
def read_root():
    return {"Hello": "Welcome to Artique API"}

# --- Artist Signup Endpoint ---
@app.post("/api/artists/signup")
async def signup_artist(
    username: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    aboutMe: str = Form(...),
    instagram: str = Form(None),
    profilePic: UploadFile = File(...)
):
    
    with engine.connect() as conn:
        query = text("SELECT * FROM artists WHERE username = :username OR email = :email")
        result = conn.execute(query, {"username": username, "email": email}).first()
        if result:
            raise HTTPException(status_code=400, detail="Username or email already exists")

    hashed_password = pwd_context.hash(password)

    file_path = os.path.join(UPLOAD_DIR, f"{username}_{profilePic.filename}")
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(profilePic.file, buffer)
    
    profile_pic_url = file_path 

    try:
        with engine.connect() as conn:
            query = text(
                """
                INSERT INTO artists (username, email, hashed_password, about_me, profile_pic_url)
                VALUES (:username, :email, :hashed_password, :about_me, :profile_pic_url)
                RETURNING id 
                """
            )
            new_artist = conn.execute(query, {
                "username": username,
                "email": email,
                "hashed_password": hashed_password,
                "about_me": aboutMe,
                "profile_pic_url": profile_pic_url 
            }).first()
            
            conn.commit()

        return {"status": "success", "artist_id": new_artist.id}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred: {e}")

# --- Login Endpoint ---
@app.post("/api/auth/login")
async def login_artist(form_data: ArtistLogin):
    try:
        with engine.connect() as conn:
            query = text("SELECT * FROM artists WHERE username = :username")
            artist = conn.execute(query, {"username": form_data.username}).mappings().first()

            if not artist:
                raise HTTPException(status_code=404, detail="Artist not found")

            if not pwd_context.verify(form_data.password, artist.hashed_password):
                raise HTTPException(status_code=400, detail="Incorrect password")

            return {
                "status": "success", 
                "artist_id": artist.id, 
                "username": artist.username
            }

    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=f"An error occurred: {e}")

# --- Add Product Endpoint ---
@app.post("/api/products")
async def add_product_json(product: ProductCreate):
    try:
        with engine.connect() as conn:
            query = text(
                """
                INSERT INTO products (artist_id, name, description, price, image_url)
                VALUES (:artist_id, :name, 'No description', :price, :image_url)
                RETURNING id
                """
            )
            new_product = conn.execute(query, {
                "artist_id": product.artist_id,
                "name": product.name,
                "price": product.price,
                "image_url": product.image_url
            }).first()
            
            conn.commit()

        return {"status": "product created", "product_id": new_product.id}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create product: {e}")

# --- Get All Products Endpoint ---
@app.get("/api/products")
async def get_all_products():
    try:
        with engine.connect() as conn:
            query = text(
                """
                SELECT 
                    products.id, 
                    products.name AS title, 
                    products.price,
                    products.image_url AS "imageUrl", 
                    artists.username AS artist 
                FROM products 
                JOIN artists ON products.artist_id = artists.id
                ORDER BY products.created_at DESC
                """
            )
            result = conn.execute(query).mappings().all()
            return result
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred: {e}")

# --- 👇 NEW ENDPOINT ADDED HERE ---
@app.get("/api/artists/{artist_id}")
async def get_artist_profile(artist_id: int):
    try:
        with engine.connect() as conn:
            # 1. Get Artist's Profile Info
            artist_query = text("SELECT id, username, about_me, profile_pic_url FROM artists WHERE id = :id")
            artist = conn.execute(artist_query, {"id": artist_id}).mappings().first()

            if not artist:
                raise HTTPException(status_code=404, detail="Artist not found")

            # 2. Get All of That Artist's Products
            products_query = text(
                """
                SELECT 
                    id, 
                    name AS title, 
                    price, 
                    image_url AS "imageUrl" 
                FROM products 
                WHERE artist_id = :id 
                ORDER BY created_at DESC
                """
            )
            products = conn.execute(products_query, {"id": artist_id}).mappings().all()

            # 3. Combine and Return
            return {**artist, "products": products}

    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=f"An error occurred: {e}")