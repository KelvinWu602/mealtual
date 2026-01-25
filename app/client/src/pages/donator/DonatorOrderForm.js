import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadImage, createOrder } from '../../services/api';

function DonatorOrderForm() {
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleImageSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await uploadImage(formData);
      setImageUrl(response.data.url);
    } catch (err) {
      setError('圖片上傳失敗');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageUrl) {
      setError('請先上傳圖片');
      return;
    }

    try {
      const location = await getCurrentLocation();
      const response = await createOrder(description, address, location, imageUrl);
      navigate(`/donator/waiting/${response.data.id}`);
    } catch (err) {
      setError('建立訂單失敗');
    }
  };

  const getCurrentLocation = () => {
    return new Promise((resolve) => {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => resolve([position.coords.longitude, position.coords.latitude]),
          () => resolve([114.1577, 22.2855])
        );
      } else {
        resolve([114.1577, 22.2855]);
      }
    });
  };

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">訂單資料</h1></div>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="camera-button" onClick={() => document.getElementById('camera-input').click()}>
          {uploading ? '上傳中...' : imageFile ? '已選擇圖片' : '📷 拍照上傳食物照片'}
          <input id="camera-input" type="file" accept="image/*" capture="environment" className="camera-input" onChange={handleImageSelect} />
        </div>
        {imageUrl && <img src={imageUrl} alt="Preview" className="preview-image" />}
        <div className="form-group">
          <label className="form-label">食物簡介</label>
          <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="描述食物內容" required />
        </div>
        <div className="form-group">
          <label className="form-label">地址</label>
          <input type="text" className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="輸入地址" required />
        </div>
        <button type="submit" className="btn btn-primary" disabled={uploading || !imageUrl}>確認</button>
      </form>
    </div>
  );
}

export default DonatorOrderForm;
