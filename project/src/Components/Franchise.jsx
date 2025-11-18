import React, { useState } from 'react';

const Franchise = () => {
  // State for form fields
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    emailAddress: '',
    aadharNumber: '',
    dateOfBirth: '',
    villageTown: '',
    district: '',
    state: '',
    pincode: '',
    agriculturalInputs: [],
    experience: '',
    yearsOfExperience: '',
    aadharFile: null
  });
  
  // State for validation errors
  const [errors, setErrors] = useState({});
  
  // Handle input changes with validation
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Validate specific fields
    if (name === 'contactNumber') {
      // Only allow numbers and limit to 10 digits
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData({
        ...formData,
        [name]: numericValue
      });
      
      // Validate phone number
      if (numericValue.length !== 10) {
        setErrors({...errors, contactNumber: 'Phone number must be 10 digits'});
      } else {
        setErrors({...errors, contactNumber: ''});
      }
    } else if (name === 'emailAddress') {
      // Validate email format
      const emailRegex = /^[^\s@]+@gmail\.com$/;
      if (!emailRegex.test(value)) {
        setErrors({...errors, emailAddress: 'Email must be a valid @gmail.com address'});
      } else {
        setErrors({...errors, emailAddress: ''});
      }
    } else if (name === 'aadharNumber') {
      // Only allow numbers and limit to 12 digits
      const numericValue = value.replace(/\D/g, '').slice(0, 12);
      setFormData({
        ...formData,
        [name]: numericValue
      });
      
      // Validate Aadhar number
      if (numericValue.length !== 12) {
        setErrors({...errors, aadharNumber: 'Aadhar number must be 12 digits'});
      } else {
        setErrors({...errors, aadharNumber: ''});
      }
    } else if (name === 'pincode') {
      // Only allow numbers and limit to 6 digits
      const numericValue = value.replace(/\D/g, '').slice(0, 6);
      setFormData({
        ...formData,
        [name]: numericValue
      });
      
      // Validate Pincode
      if (numericValue.length !== 6) {
        setErrors({...errors, pincode: 'Pincode must be 6 digits'});
      } else {
        setErrors({...errors, pincode: ''});
      }
    }
  };
  
  // Handle checkbox changes
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData({
        ...formData,
        agriculturalInputs: [...formData.agriculturalInputs, value]
      });
    } else {
      setFormData({
        ...formData,
        agriculturalInputs: formData.agriculturalInputs.filter(item => item !== value)
      });
    }
  };
  
  // Handle radio changes
  const handleRadioChange = (e) => {
    setFormData({
      ...formData,
      experience: e.target.value
    });
  };
  
  // Handle file upload
  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      aadharFile: e.target.files[0]
    });
  };
  
  // Validate form before submission
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (formData.contactNumber.length !== 10) {
      newErrors.contactNumber = 'Phone number must be 10 digits';
    }
    
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    if (!emailRegex.test(formData.emailAddress)) {
      newErrors.emailAddress = 'Email must be a valid @gmail.com address';
    }
    
    if (formData.aadharNumber.length !== 12) {
      newErrors.aadharNumber = 'Aadhar number must be 12 digits';
    }
    
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
    
    if (!formData.villageTown.trim()) {
      newErrors.villageTown = 'Village/Town name is required';
    }
    
    if (!formData.district.trim()) {
      newErrors.district = 'District is required';
    }
    
    if (!formData.state) {
      newErrors.state = 'State is required';
    }
    
    if (formData.pincode.length !== 6) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }
    
    if (formData.agriculturalInputs.length === 0) {
      newErrors.agriculturalInputs = 'Select at least one agricultural input';
    }
    
    if (!formData.experience) {
      newErrors.experience = 'Please select your experience level';
    }
    
    if (formData.experience === 'yes' && !formData.yearsOfExperience) {
      newErrors.yearsOfExperience = 'Please select years of experience';
    }
    
    if (!formData.aadharFile) {
      newErrors.aadharFile = 'Aadhar card upload is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Here you would typically send the data to your backend
      console.log('Form submitted:', formData);
      alert('Application submitted successfully!');
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto p-6 sm:p-8">
        {/* Header */}
        {/* Two Images Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-lg overflow-hidden shadow-md">
            <img 
              src="/image 62-Wwd6WuxA.png" 
              alt="Francise" 
              className="w-full h-60 "
            />
          </div>
          <div className="rounded-lg overflow-hidden shadow-md">
            <img 
              src="/image 65-swXVXn6O.png" 
              alt="Franchise" 
              className="w-full h-60 "
            />
          </div>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#04ad2c]">Franchise Application</h1>

        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Details Section */}
          <div className="border-b border-gray-200 pb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Personal Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                <input 
                  type="tel" 
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.contactNumber ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.contactNumber && <p className="mt-1 text-sm text-red-500">{errors.contactNumber}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  name="emailAddress"
                  value={formData.emailAddress}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.emailAddress ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.emailAddress && <p className="mt-1 text-sm text-red-500">{errors.emailAddress}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Aadhar Number</label>
                <input 
                  type="text" 
                  name="aadharNumber"
                  value={formData.aadharNumber}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.aadharNumber ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.aadharNumber && <p className="mt-1 text-sm text-red-500">{errors.aadharNumber}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <input 
                  type="date" 
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.dateOfBirth && <p className="mt-1 text-sm text-red-500">{errors.dateOfBirth}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Upload Aadhar Card</label>
                <input 
                  type="file" 
                  name="aadharFile"
                  onChange={handleFileChange}
                  className={`w-full px-4 py-2 border ${errors.aadharFile ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  accept="image/*,.pdf" 
                  required 
                />
                {errors.aadharFile && <p className="mt-1 text-sm text-red-500">{errors.aadharFile}</p>}
                {formData.aadharFile && (
                  <p className="mt-1 text-sm text-gray-500">Selected file: {formData.aadharFile.name}</p>
                )}
              </div>
            </div>
          </div>
          
          {/* Proposal Location Section */}
          <div className="border-b border-gray-200 pb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">DETAILS OF PROPOSAL LOCATIONS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Village/Town Name</label>
                <input 
                  type="text" 
                  name="villageTown"
                  value={formData.villageTown}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.villageTown ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.villageTown && <p className="mt-1 text-sm text-red-500">{errors.villageTown}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                <input 
                  type="text" 
                  name="district"
                  value={formData.district}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.district ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.district && <p className="mt-1 text-sm text-red-500">{errors.district}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                <select 
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.state ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required
                >
                  <option value="">Select State</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Maharashtra">Maharashtra</option>
                </select>
                {errors.state && <p className="mt-1 text-sm text-red-500">{errors.state}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                <input 
                  type="text" 
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border ${errors.pincode ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`} 
                  required 
                />
                {errors.pincode && <p className="mt-1 text-sm text-red-500">{errors.pincode}</p>}
              </div>
            </div>
          </div>
          
          {/* Agricultural Inputs Section */}
          <div className="border-b border-gray-200 pb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Agricultural Inputs</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Crops', 'Fertilizers', 'Pesticides', 'Seeds', 'Farm Equipment', 'Irrigation', 'Animal Feed', 'Organic Products'].map((item) => (
                <div key={item} className="flex items-center">
                  <input 
                    type="checkbox" 
                    id={item} 
                    value={item}
                    checked={formData.agriculturalInputs.includes(item)}
                    onChange={handleCheckboxChange}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded" 
                  />
                  <label htmlFor={item} className="ml-2 block text-sm text-gray-700">{item}</label>
                </div>
              ))}
            </div>
            {errors.agriculturalInputs && <p className="mt-2 text-sm text-red-500">{errors.agriculturalInputs}</p>}
          </div>
          
          {/* Work Experience Section */}
          <div className="border-b border-gray-200 pb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Work Experience</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Do you have experience in agriculture?</label>
                <div className="flex space-x-4">
                  <div className="flex items-center">
                    <input 
                      type="radio" 
                      id="exp-yes" 
                      name="experience"
                      value="yes"
                      checked={formData.experience === 'yes'}
                      onChange={handleRadioChange}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300" 
                    />
                    <label htmlFor="exp-yes" className="ml-2 block text-sm text-gray-700">Yes</label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      type="radio" 
                      id="exp-no" 
                      name="experience"
                      value="no"
                      checked={formData.experience === 'no'}
                      onChange={handleRadioChange}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300" 
                    />
                    <label htmlFor="exp-no" className="ml-2 block text-sm text-gray-700">No</label>
                  </div>
                </div>
                {errors.experience && <p className="mt-1 text-sm text-red-500">{errors.experience}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
                <select 
                  name="yearsOfExperience"
                  value={formData.yearsOfExperience}
                  onChange={handleInputChange}
                  className={`w-full md:w-1/2 px-4 py-2 border ${errors.yearsOfExperience ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500`}
                  disabled={formData.experience === 'no'}
                >
                  <option value="">Select Experience</option>
                  <option value="0-2 years">0-2 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="6-10 years">6-10 years</option>
                  <option value="10+ years">10+ years</option>
                </select>
                {errors.yearsOfExperience && <p className="mt-1 text-sm text-red-500">{errors.yearsOfExperience}</p>}
              </div>
            </div>
          </div>
          
          {/* Submit Button */}
          <div className="text-center">
            <button 
              type="submit" 
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-8 rounded-lg transition duration-300 shadow-md"
              style={{ backgroundColor: '#fb6f04' }}
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Franchise;