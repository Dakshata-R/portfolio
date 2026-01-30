import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initialize EmailJS with your public key
    emailjs.init("mVpf0ORF8B7NSgM_X"); // Replace with your EmailJS public key
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setResult("Sending...");

    const form = event.target;
    const formData = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
      subject: "Dakshata - New Form Submission"
    };

    try {
      // Replace these with your actual EmailJS credentials
      const response = await emailjs.send(
        "service_3519fc3",      // Replace with your EmailJS service ID
        "template_j15lkaw",     // Replace with your EmailJS template ID
        formData
      );

      if (response.status === 200) {
        setResult("Message sent successfully!");
        form.reset();
      } else {
        setResult("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setResult("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="contact" className="w-full px-[12%] py-10 scroll-mt-20" 
         style={{
           backgroundImage: "url('/assets/footer-bg-color.png')",
           backgroundRepeat: "no-repeat",
           backgroundSize: "90% auto",
           backgroundPosition: "center"
         }}>
      <h4 className="text-center mb-2 text-lg font-Ovo">Connect with me</h4>
      <h2 className="text-center text-5xl font-Ovo">Get in touch</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">I'd love to hear from you! If you have any questions, comments or feedback, please use the form below.</p>

      <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
        <input type="hidden" name="subject" value="Eliana Jade - New form Submission" />

        <div className="grid grid-cols-auto gap-6 mt-10 mb-8">
          <input 
            type="text" 
            placeholder="Enter your name" 
            className="flex-1 px-3 py-2 focus:ring-1 outline-none border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-darkHover/30" 
            required 
            name="name" 
          />
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-3 py-2 focus:ring-1 outline-none border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-darkHover/30" 
            required 
            name="email" 
          />
        </div>
        <textarea 
          rows="6" 
          placeholder="Enter your message" 
          className="w-full px-4 py-2 focus:ring-1 outline-none border border-gray-300 dark:border-white/30 rounded-md bg-white mb-6 dark:bg-darkHover/30" 
          required 
          name="message"
        ></textarea>
        
        <button 
          type='submit' 
          disabled={isLoading}
          className="py-2 px-8 w-max flex items-center justify-between gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500 dark:bg-transparent dark:border dark:border-white/30 dark:hover:bg-darkHover disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Sending..." : "Submit now"}
          {!isLoading && <img src="/assets/right-arrow-white.png" alt="" className="w-4" />}
        </button>
        
        {result && (
          <p className={`mt-4 text-center ${result.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
            {result}
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;