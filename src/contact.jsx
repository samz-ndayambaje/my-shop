
import React, { useState } from "react";


function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  }

  return (
    <section id="contact" className="w-full bg-white pb-16">

    
      <div
        className="mx-4 md:mx-8 h-[350px] rounded-md bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600')",
        }}
      ></div>

     
      <div className="relative bg-white shadow-lg rounded-md
        w-[92%] md:w-[72%] lg:w-[700px]
        mx-auto -mt-32 px-6 md:px-14 py-12">

        <div className="flex items-center gap-3 text-sm text-gray-500 mb-7">
          <a href="/" className="hover:text-green-500">
            Home
          </a>

          <span>•</span>

          <span className="text-green-500">
            Contact us
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-5">
          Let's level up your brand,
          <br />
          together
        </h1>

       
        <p className="text-gray-600 text-base md:text-lg mb-10">
          You can reach us anytime via{" "}
          <a
            href="mailto:example@gmail.com"
            className="text-green-500"
          >
            example@gmail.com
          </a>
        </p>

        <hr className="border-gray-200 mb-10" />

        
        <form onSubmit={handleSubmit} className="space-y-6">

        
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full h-14 border border-gray-300 rounded-md px-4 outline-none focus:border-green-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full h-14 border border-gray-300 rounded-md px-4 outline-none focus:border-green-500"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full h-14 border border-gray-300 rounded-md px-4 outline-none focus:border-green-500"
          />

         
          <textarea
            name="message"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full border border-gray-300 rounded-md p-4 outline-none focus:border-green-500 resize-none"
          ></textarea>

          <button
            type="submit"
            className="bg-green-500 text-white px-8 py-4 rounded-md font-semibold hover:bg-green-600 transition duration-300"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;
