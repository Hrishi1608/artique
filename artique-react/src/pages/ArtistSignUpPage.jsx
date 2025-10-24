// src/pages/ArtistSignUpPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/ArtistSignUp.css';

function ArtistSignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '', email: '', password: '', confirmPassword: '',
    profilePic: null, profilePicPreview: '', aboutMe: '',
    instagram: '', facebook: '', twitter: '',
    products: [{ name: '', description: '', price: '', image: null, imagePreview: '' }]
  });

  const navigate = useNavigate();
  const nextStep = () => setCurrentStep(prev => (prev < 3 ? prev + 1 : prev));
  const prevStep = () => setCurrentStep(prev => (prev > 1 ? prev - 1 : prev));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  // Handlers for file inputs and product list (they are correct)
  const handleFileChange = (e) => {
    const { name } = e.target;
    const file = e.target.files[0];
    if (file) setFormData(prev => ({ ...prev, [name]: file, [`${name}Preview`]: URL.createObjectURL(file) }));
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
  const addProduct = () => { setFormData(prev => ({ ...prev, products: [...prev.products, { name: '', description: '', price: '', image: null, imagePreview: '' }] })); };
  const removeProduct = (index) => { const updatedProducts = formData.products.filter((_, i) => i !== index); setFormData(prev => ({ ...prev, products: updatedProducts })); };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ... your fetch logic to submit the form
    alert('Form submitted!');
    navigate('/login');
  };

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
              <div className="form-group"><label className="form-label">Profile Picture *</label><div className="file-upload"><input type="file" name="profilePic" onChange={handleFileChange} accept="image/*" /><div className="upload-icon">📸</div><div className="upload-text">Click to upload</div></div>{formData.profilePicPreview && <img src={formData.profilePicPreview} alt="Preview" className="image-preview" style={{display: 'block', maxWidth: '100px', maxHeight: '100px', borderRadius: '50%'}}/>}</div>
              <div className="form-group"><label className="form-label">About Me *</label><textarea className="form-input" name="aboutMe" value={formData.aboutMe} onChange={handleChange} required></textarea></div>
              <div className="form-group"><label className="form-label">Instagram URL</label><input type="text" className="form-input" name="instagram" value={formData.instagram} onChange={handleChange} /></div>
              <div className="form-actions"><button type="button" className="btn btn-back" onClick={prevStep}>← Back</button><button type="button" className="btn btn-next" onClick={nextStep}>Next Step →</button></div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="form-step active">
              <h2 className="form-title">Showcase Your Work</h2>
              <div id="productsContainer">
                {formData.products.map((product, index) => (
                  <div className="product-item" key={index}>
                    <button type="button" className="remove-product" onClick={() => removeProduct(index)}>×</button>
                    <div className="form-group"><label>Product Name</label><input type="text" name="name" value={product.name} onChange={(e) => handleProductChange(index, e)} /></div>
                    <div className="form-group"><label>Description</label><textarea name="description" value={product.description} onChange={(e) => handleProductChange(index, e)}></textarea></div>
                    <div className="form-group"><label>Price (₹)</label><input type="number" name="price" value={product.price} onChange={(e) => handleProductChange(index, e)} /></div>
                    <div className="form-group"><label>Product Image</label><div className="file-upload"><input type="file" onChange={(e) => handleProductFileChange(index, e)} /><div className="upload-icon">🖼️</div></div>{product.imagePreview && <img src={product.imagePreview} />}</div>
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