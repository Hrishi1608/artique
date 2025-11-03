// src/pages/ArtistSignUpPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/ArtistSignUp.css'; // Make sure this CSS file exists

function ArtistSignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '', 
    email: '', 
    password: '', 
    confirmPassword: '',
    profilePic: null, 
    profilePicPreview: '', 
    aboutMe: '',
    instagram: '', 
    facebook: '', 
    twitter: '',
    products: [{ name: '', description: '', price: '', image: null, imagePreview: '' }]
  });

  const navigate = useNavigate();
  const nextStep = () => setCurrentStep(prev => (prev < 3 ? prev + 1 : prev));
  const prevStep = () => setCurrentStep(prev => (prev > 1 ? prev - 1 : prev));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleFileChange = (e) => {
    const { name } = e.target;
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ 
        ...prev, 
        [name]: file, 
        [`${name}Preview`]: URL.createObjectURL(file) 
      }));
    }
  };

  const handleProductChange = (index, e) => {
    const { name, value } = e.target;
    const updatedProducts = [...formData.products];
    updatedProducts[index][name] = value;
    setFormData(prev => ({ ...prev, products: updatedProducts }));
  };

  const handleProductFileChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const updatedProducts = [...formData.products];
      updatedProducts[index].image = file;
      updatedProducts[index].imagePreview = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, products: updatedProducts }));
    }
  };

  const addProduct = () => { 
    setFormData(prev => ({ 
      ...prev, 
      products: [...prev.products, { name: '', description: '', price: '', image: null, imagePreview: '' }] 
    })); 
  };
  
  const removeProduct = (index) => { 
    const updatedProducts = formData.products.filter((_, i) => i !== index); 
    setFormData(prev => ({ ...prev, products: updatedProducts })); 
  };

  // --- HANDLE SUBMIT ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- PART 1: Create the Artist ---
    
    // 1. Create FormData for the artist
    const artistData = new FormData();
    artistData.append('username', formData.username);
    artistData.append('email', formData.email);
    artistData.append('password', formData.password);
    artistData.append('aboutMe', formData.aboutMe);
    artistData.append('instagram', formData.instagram);
    
    if (formData.profilePic) {
      artistData.append('profilePic', formData.profilePic, formData.profilePic.name);
    } else {
      alert('Please add a profile picture.');
      return;
    }

    let artist_id;

    try {
      const artistResponse = await fetch('http://localhost:8000/api/artists/signup', {
        method: 'POST',
        body: artistData, // No 'Content-Type' header, browser sets it for FormData
      });

      if (!artistResponse.ok) {
        const err = await artistResponse.json();
        throw new Error(err.detail || 'Failed to create artist');
      }

      const result = await artistResponse.json();
      artist_id = result.artist_id;
      console.log('Artist created with ID:', artist_id);

    } catch (error) {
      console.error('Artist creation error:', error);
      alert(`Artist signup failed: ${error.message}`);
      return; // Stop if artist creation fails
    }

    // --- PART 2: Create the Products (if artist was created) ---

    if (artist_id) {
      try {
        // Create an array of promises for all product uploads
        const productPromises = formData.products.map(product => {
          // Skip products that don't have an image OR a name
          if (!product.image || !product.name) return null; 

          const productData = new FormData();
          productData.append('artist_id', artist_id);
          productData.append('name', product.name);
          productData.append('description', product.description);
          productData.append('price', product.price);
          productData.append('image', product.image, product.image.name);

          return fetch('http://localhost:8000/api/products', {
            method: 'POST',
            body: productData,
          });
        });

        // Wait for all product uploads to finish
        // We filter out any nulls from skipped products
        await Promise.all(productPromises.filter(p => p !== null));

        console.log('All products uploaded!');
        alert('Profile created successfully! You can now log in.');
        navigate('/login'); // Redirect to login on full success

      } catch (error) {
        console.error('Product upload error:', error);
        alert('Artist profile was created, but failed to upload products.');
        // Still navigate, as the artist *was* created
        navigate('/login');
      }
    }
  };
  // --- END HANDLE SUBMIT ---


  const progressWidth = ((currentStep - 1) / 2) * 100;

  return (
    <div className="container">
      <div className="logo">
        <div className="logo-content">
          <div className="logo-icon">🎨</div>
          Artique
        </div>
      </div>
      <div className="form-container">
        <div className="progress-bar">
          <div className="progress-line" style={{ width: `${progressWidth}%` }}></div>
          <div className="progress-step">
            <div className={`step-circle ${currentStep === 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>{currentStep > 1 ? '✓' : '1'}</div>
            <div className={`step-label ${currentStep === 1 ? 'active' : ''}`}>Account</div>
          </div>
          <div className="progress-step">
            <div className={`step-circle ${currentStep === 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>{currentStep > 2 ? '✓' : '2'}</div>
            <div className={`step-label ${currentStep === 2 ? 'active' : ''}`}>Profile</div>
          </div>
          <div className="progress-step">
            <div className={`step-circle ${currentStep === 3 ? 'active' : ''}`}>3</div>
            <div className={`step-label ${currentStep === 3 ? 'active' : ''}`}>Portfolio</div>
          </div>
        </div>
        <form id="artistSignupForm" onSubmit={handleSubmit}>
          {currentStep === 1 && (
            <div className="form-step active">
              <h2 className="form-title">Create Your Account</h2>
              <div className="form-group"><label className="form-label">Username *</label><input type="text" className="form-input" name="username" value={formData.username} onChange={handleChange} required /></div>
              <div className="form-group"><label className="form-label">Email Address *</label><input type="email" className="form-input" name="email" value={formData.email} onChange={handleChange} required /></div>
              <div className="form-group"><label className="form-label">Password *</label><input type="password" className="form-input" name="password" value={formData.password} onChange={handleChange} required /></div>
              <div className="form-group"><label className="form-label">Confirm Password *</label><input type="password" className="form-input" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required /></div>
              <div className="form-actions"><button type="button" className="btn btn-next" onClick={nextStep}>Next Step →</button></div>
            </div>
          )}
          {currentStep === 2 && (
            <div className="form-step active">
              <h2 className="form-title">Build Your Profile & Socials</h2>
              <div className="form-group"><label className="form-label">Profile Picture *</label><div className="file-upload"><input type="file" name="profilePic" onChange={handleFileChange} accept="image/*" required /><div className="upload-icon">📸</div><div className="upload-text">Click to upload</div></div>{formData.profilePicPreview && <img src={formData.profilePicPreview} alt="Preview" className="image-preview" style={{display: 'block', width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover'}}/>}</div>
              <div className="form-group"><label className="form-label">About Me *</label><textarea className="form-input" name="aboutMe" value={formData.aboutMe} onChange={handleChange} required></textarea></div>
              <div className="form-group"><label className="form-label">Instagram URL</label><input type="text" className="form-input" name="instagram" value={formData.instagram} onChange={handleChange} /></div>
              {/* <div className="form-group"><label className="form-label">Facebook URL</label><input type="text" className="form-input" name="facebook" value={formData.facebook} onChange={handleChange} /></div> */}
              {/* <div className="form-group"><label className="form-label">Twitter URL</label><input type="text" className="form-input" name="twitter" value={formData.twitter} onChange={handleChange} /></div> */}
              <div className="form-actions"><button type="button" className="btn btn-back" onClick={prevStep}>← Back</button><button type="button" in className="btn btn-next" onClick={nextStep}>Next Step →</button></div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="form-step active">
              <h2 className="form-title">Showcase Your Work</h2>
              <div id="productsContainer">
                {formData.products.map((product, index) => (
                  <div className="product-item" key={index}>
                    <button type="button" className="remove-product" onClick={() => removeProduct(index)}>×</button>
                    {/* --- FIX WAS HERE --- */}
                    <div className="form-group"><label>Product Name *</label><input type="text" name="name" value={product.name} onChange={(e) => handleProductChange(index, e)} required /></div>
                    
                    <div className="form-group"><label>Description</label><textarea name="description" value={product.description} onChange={(e) => handleProductChange(index, e)}></textarea></div>
                    
                    {/* --- FIX WAS HERE --- */}
                    <div className="form-group"><label>Price (₹) *</label><input type="number" name="price" value={product.price} onChange={(e) => handleProductChange(index, e)} required /></div>
                    
                    {/* --- FIX WAS HERE --- */}
                    <div className="form-group"><label>Product Image *</label><div className="file-upload"><input type="file" onChange={(e) => handleProductFileChange(index, e)} required /><div className="upload-icon">🖼️</div></div>{product.imagePreview && <img src={product.imagePreview} alt="Product Preview" className="image-preview" style={{display: 'block', width: '100px', height: '100px', objectFit: 'cover'}} />}</div>
                  </div>
                ))}
              </div>
              <button type="button" className="add-product-btn" onClick={addProduct}><span>➕</span> Add Product</button>
              <div className="form-actions"><button type="button" className="btn btn-back" onClick={prevStep}>← Back</button><button type="submit" className="btn btn-submit">Create Profile 🎉</button></div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default ArtistSignUpPage;