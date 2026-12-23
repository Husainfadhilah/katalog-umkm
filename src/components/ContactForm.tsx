// src/components/ContactForm.tsx
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData, // Salin semua properti yang ada
      [name]: value, // Timpa properti yang berubah
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Data yang disubmit:", formData);
    alert(`Terima kasih, ${formData.firstName}! Data Anda telah disubmit.`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulir Kontak</h2>
      <div>
        <label>Nama Depan:</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Nama Belakang:</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Submit</button>
      <p>Current Data: {JSON.stringify(formData)}</p>
    </form>
  );
}

export default ContactForm;