import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

function AddBatch() {
  const [formData, setFormData] = useState({
    batchCode: '',
    trekName: '',
    date: '',
    totalIncome: '',
    totalExpense: '',
    totalProfit: '',
    leadName: '',
    leadId: '',
    leadPayment: '',
    stayDetails: '',
    notes: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'batches'), {
      ...formData,
      totalIncome: Number(formData.totalIncome || 0),
      totalExpense: Number(formData.totalExpense || 0),
      totalProfit: Number(formData.totalProfit || 0),
      leadPayment: Number(formData.leadPayment || 0),
    });
    alert('Batch added successfully');
    setFormData({
      batchCode: '',
      trekName: '',
      date: '',
      totalIncome: '',
      totalExpense: '',
      totalProfit: '',
      leadName: '',
      leadId: '',
      leadPayment: '',
      stayDetails: '',
      notes: '',
    });
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Add New Batch</h2>
      <form onSubmit={handleSubmit}>
        <input name="batchCode" placeholder="Batch Code" value={formData.batchCode} onChange={handleChange} /><br /><br />
        <input name="trekName" placeholder="Trek Name" value={formData.trekName} onChange={handleChange} /><br /><br />
        <input name="date" type="date" placeholder="Date" value={formData.date} onChange={handleChange} /><br /><br />

        <input name="totalIncome" placeholder="Total Income" value={formData.totalIncome} onChange={handleChange} /><br /><br />
        <input name="totalExpense" placeholder="Total Expense" value={formData.totalExpense} onChange={handleChange} /><br /><br />
        <input name="totalProfit" placeholder="Total Profit" value={formData.totalProfit} onChange={handleChange} /><br /><br />

        <input name="leadName" placeholder="Lead Name" value={formData.leadName} onChange={handleChange} /><br /><br />
        <input name="leadId" placeholder="Lead ID (optional)" value={formData.leadId} onChange={handleChange} /><br /><br />
        <input name="leadPayment" placeholder="Lead Payment" value={formData.leadPayment} onChange={handleChange} /><br /><br />

        <textarea name="stayDetails" placeholder="Stay Details" value={formData.stayDetails} onChange={handleChange} /><br /><br />
        <textarea name="notes" placeholder="Notes" value={formData.notes} onChange={handleChange} /><br /><br />

        <button type="submit">Add Batch</button>
      </form>
    </div>
  );
}

export default AddBatch;
