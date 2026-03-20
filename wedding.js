 const weddingDate = new Date("May 21 , 2026 16:00:00").getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = weddingDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById("days").innerText = days;
            document.getElementById("hours").innerText = hours;
            document.getElementById("minutes").innerText = minutes;
            document.getElementById("seconds").innerText = seconds;

            if (distance < 0) {
                clearInterval(timerInterval);
                document.querySelector(".timer").innerHTML = "<h3>The Celebration has Begun!</h3>";
            }
        };

        const timerInterval = setInterval(updateTimer, 1000);
        updateTimer(); 

        document.getElementById("weddingForm").addEventListener("submit", function(e) {
            e.preventDefault();
            
            const name = document.getElementById("name").value;
            const attend = document.getElementById("attendance").value;

            this.style.display = "none";
            document.getElementById("responseMessage").style.display = "block";
            
            console.log(`RSVP Received: ${name} is attending: ${attend}`);
        });
        let slideIndex = 0;
    const slides = document.getElementsByClassName("slide");

    function showSlide(index) {
      if (index >= slides.length) slideIndex = 0;
      if (index < 0) slideIndex = slides.length - 1;

      for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
      }

      slides[slideIndex].style.display = "block";
    }

    function next() {
      slideIndex++;
      showSlide(slideIndex);
    }

    function prev() {
      slideIndex--;
      showSlide(slideIndex);
    }
      
     showSlide(slideIndex);