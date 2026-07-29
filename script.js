console.log("Gleamo Services Website Loaded");
function toggleDetails(id) {

    let box = document.getElementById(id);

    if (box.style.display === "block") {

        box.style.display = "none";

    }

    else {

        box.style.display = "block";

    }
    // MOBILE MENU


    function toggleMenu() {

        let menu = document.querySelector(".nav-links");

        menu.classList.toggle("active");

    } function toggleDetails(id, button) {

        let box = document.getElementById(id);

        let arrow = button.querySelector("span");


        if (box.style.display === "block") {

            box.style.display = "none";

            arrow.innerHTML = "▼";

        }

        else {

            box.style.display = "block";

            arrow.innerHTML = "▲";

        }

    }





    function selectService(serviceName) {


        let service = document.getElementById("service");


        service.value = serviceName;



        document.getElementById("contact").scrollIntoView({

            behavior: "smooth"

        });


    }