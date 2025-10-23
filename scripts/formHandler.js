function formHandler () {
   const form = document.querySelector("#contact-form");

   form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.querySelector("#name").value.trim();
      const email = document.querySelector("#email").value.trim();
      const message = document.querySelector("#message").value.trim();

      if ( !name || !email || !message) {
        alert("⚠️ Please fill in all fields!")
      }

      alert(`✅ Thanks, ${name}! Your message has been sent`);
      form.reset();
   });

}

export default formHandler;