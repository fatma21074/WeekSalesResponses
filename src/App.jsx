
import React, { useState } from 'react';
import { 
  ClipboardList, 
  Users, 
  TrendingDown, 
  Package,
  Save,
  Loader2
} from 'lucide-react';

export default function WeeklySalesReportForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    headName: '',
    region: '',
    weekEnding: '',
    headcountChange: 'no_change',
    headcountReason: '',
    decreaseCount: 1,
    retentionSteps: [''],
    teamAchievementProjection: '',
    below85Count: 0,
    below85Actions: [],
    shippingCount: 0,
    shippingActions: []
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'headcountChange') {
      setFormData(prev => ({ 
        ...prev, 
        [name]: value,
        decreaseCount: value === 'decrease' ? Math.max(1, prev.decreaseCount) : prev.decreaseCount,
        retentionSteps: value === 'decrease' && prev.retentionSteps.length === 0 ? [''] : prev.retentionSteps
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleDynamicCountChange = (e, countField, arrayField) => {
    const rawValue = e.target.value;
    const count = rawValue === '' ? '' : Math.max(0, parseInt(rawValue, 10) || 0);
    const arrayLength = count === '' ? 0 : count;

    setFormData(prev => {
      const newArray = [...prev[arrayField]];
      if (arrayLength > newArray.length) {
        for (let i = newArray.length; i < arrayLength; i++) {
          newArray.push('');
        }
      } else if (arrayLength < newArray.length) {
        newArray.length = arrayLength;
      }
      return { ...prev, [countField]: count, [arrayField]: newArray };
    });
  };

  const handleDynamicArrayItemChange = (index, value, arrayField) => {
    setFormData(prev => {
      const newArray = [...prev[arrayField]];
      newArray[index] = value;
      return { ...prev, [arrayField]: newArray };
    });
  };
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbydtxS6p7xp5TCVfQeIQ0Y1wUyGGns6lzoCqdYBzubQ5WojKjiW4h-yB0lG5l_gG2mL/exec';

  try {
    const formBody = new URLSearchParams();
    formBody.append('data', JSON.stringify(formData));
    
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: formBody
    });
    
    console.log('✅ Sent!');
    setSubmitSuccess(true);
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    setIsSubmitting(false);
  }
};

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Save className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Report Submitted!</h2>
          <p className="text-gray-600 mb-6">Your weekly sales performance report has been successfully recorded.</p>
          <button 
            onClick={() => {
              setSubmitSuccess(false);
              window.scrollTo(0, 0);
            }}
            className="w-full bg-blue-600 text-white rounded-md py-2 px-4 hover:bg-blue-700 transition-colors"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        
        <div className="bg-blue-800 px-8 py-6 text-white">
          <div className="flex items-center space-x-3">
            <ClipboardList className="h-8 w-8 text-blue-200" />
            <h1 className="text-2xl font-bold">Weekly Sales Performance Report</h1>
          </div>
          <p className="mt-2 text-blue-200 text-sm">
            Confidential internal reporting for Team Heads. Please complete all required fields accurately.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          
          {/* General Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Team Head Name</label>
              <input type="text" name="headName" required className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" onChange={handleInputChange} value={formData.headName} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Region / Territory</label>
              <select name="region" required className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" onChange={handleInputChange} value={formData.region}>
                <option value="" disabled>Select Region</option>
                <option value="Hend">Hend</option>
                <option value="Ali">Ali</option>
                <option value="Abdelrahman">Abdelrahman</option>
                <option value="Dunia">Dunia</option>
                <option value="Yasmen">Yasmen</option>
                <option value="Esraa saad">Esraa saad</option>
                <option value="Esraa salah">Esraa salah</option>
                <option value="Radwa">Radwa</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Week Ending</label>
              <input type="date" name="weekEnding" required className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" onChange={handleInputChange} value={formData.weekEnding} />
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Team Headcount */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Users className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">Team Headcount Changes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select name="headcountChange" className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" onChange={handleInputChange} value={formData.headcountChange}>
                  <option value="no_change">No Change</option>
                  <option value="increase">Increase</option>
                  <option value="decrease">Decrease</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Reasons for Change</label>
                <input type="text" name="headcountReason" placeholder="e.g., New hire onboarded, Resignation, etc." className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed" disabled={formData.headcountChange === 'no_change'} onChange={handleInputChange} value={formData.headcountReason} />
              </div>
            </div>

            {formData.headcountChange === 'decrease' && (
              <div className="bg-blue-50 rounded-lg p-5 border border-blue-100 mt-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-blue-900 mb-2">Number of Decrease Cases</label>
                  <input type="number" min="1" className="w-32 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" value={formData.decreaseCount} onChange={(e) => handleDynamicCountChange(e, 'decreaseCount', 'retentionSteps')} />
                </div>
                <div className="space-y-4">
                  {formData.retentionSteps.map((step, index) => (
                    <div key={index} className="bg-white p-4 rounded-md shadow-sm border border-gray-200">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Retention Steps Taken - Case #{index + 1}</label>
                      <textarea rows="2" className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" value={step} onChange={(e) => handleDynamicArrayItemChange(index, e.target.value, 'retentionSteps')} required></textarea>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <hr className="border-gray-200" />

          {/* Performance Metrics */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <TrendingDown className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">Team Performance Metrics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Team achievement projection % for target 2</label>
                <div className="relative rounded-md shadow-sm">
                  <input type="number" name="teamAchievementProjection" min="0" max="100" step="0.1" className="w-full border border-gray-300 rounded-md py-2 pl-3 pr-8 focus:ring-blue-500 focus:border-blue-500" onChange={handleInputChange} value={formData.teamAchievementProjection} placeholder="0" />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">%</span>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Count of members below 85%</label>
                <input type="number" name="below85Count" min="0" required className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => handleDynamicCountChange(e, 'below85Count', 'below85Actions')} value={formData.below85Count} />
              </div>
            </div>
            
            {formData.below85Count > 0 && (
              <div className="bg-red-50 rounded-lg p-5 border border-red-100 mt-4 space-y-4">
                <h3 className="text-sm font-medium text-red-900 mb-2">Coaching Plans for Underperforming Members</h3>
                {formData.below85Actions.map((action, index) => (
                  <div key={`below85-${index}`} className="bg-white p-4 rounded-md shadow-sm border border-gray-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Coaching steps taken - Member #{index + 1}</label>
                    <textarea rows="2" className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" value={action} onChange={(e) => handleDynamicArrayItemChange(index, e.target.value, 'below85Actions')} required></textarea>
                  </div>
                ))}
              </div>
            )}
          </div>

          <hr className="border-gray-200" />

          {/* Shipping Rate */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Package className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">Shipping Rate Performance</h2>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Count of underperforming members in shipping rate</label>
              <input type="number" name="shippingCount" min="0" required className="w-full md:w-1/2 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => handleDynamicCountChange(e, 'shippingCount', 'shippingActions')} value={formData.shippingCount} />
            </div>

            {formData.shippingCount > 0 && (
              <div className="bg-orange-50 rounded-lg p-5 border border-orange-100 mt-4 space-y-4">
                <h3 className="text-sm font-medium text-orange-900 mb-2">Action Plans for Shipping Rate Improvement</h3>
                {formData.shippingActions.map((action, index) => (
                  <div key={`shipping-${index}`} className="bg-white p-4 rounded-md shadow-sm border border-gray-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Action taken - Member #{index + 1}</label>
                    <textarea rows="2" className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" value={action} onChange={(e) => handleDynamicArrayItemChange(index, e.target.value, 'shippingActions')} required></textarea>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="pt-6 flex justify-end">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Save className="h-5 w-5 mr-2" />
              )}
              {isSubmitting ? 'Submitting...' : 'Submit Weekly Report'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}