
    // --------------------------------------------------------------//
    const mouseLight = document.getElementById("mouse-light");

    document.addEventListener("mousemove", function(event) {

        mouseLight.style.left = event.clientX + "px";
        mouseLight.style.top = event.clientY + "px";

    });

    let acont = true;

    if(acont==true){

        document.getElementById("unban").innerText = "Unban";
        document.getElementById("unban").style.color = "lime";
    } else{

        document.getElementById("unban").innerText = "Ban";
        document.getElementById("unban").style.color = "red";
        console.log("Shoma Ban Hastid")
    }

    // Rank
    let rank = "Founder";
    // Rank

    if(rank =="Player"){

        document.getElementById("rankj").innerText = "Rank: Player";
         document.getElementById("rankj").style.color = "white";
         document.getElementById("unban").style.marginLeft = "-730px";
    } else if(rank =="Helper"){

        document.getElementById("rankj").innerText = "Rank: Helper";
        document.getElementById("rankj").style.color = "aqua";
        document.getElementById("rankj").style.marginLeft = "165px";
        document.getElementById("unban").style.marginLeft = "-730px";
    } else if(rank =="Helper Manager"){

        document.getElementById("rankj").innerText = "Rank: Helper Manager";
        document.getElementById("rankj").style.color = "blue";
        document.getElementById("rankj").style.marginLeft = "100px";
        document.getElementById("unban").style.marginLeft = "-735px";
    } else if(rank =="Admin"){
         document.getElementById("rankj").innerText = "Rank: Admin";
         document.getElementById("rankj").style.color = "yellow";
    } else if(rank == "Manager"){

        document.getElementById("rankj").innerText = "Rank: Manager";
        document.getElementById("rankj").style.color = "#510ed7";
        document.getElementById("rankj").style.marginLeft = "155px";
    } else if(rank == "Founder"){

         document.getElementById("rankj").innerText = "Rank: Founder";
         document.getElementById("rankj").style.color = "#ff0000";
         document.getElementById("rankj").style.marginLeft = "155px";
    }
    
    else{

        document.getElementById("rankj").innerText = "Rank: None";
        document.getElementById("rankj").style.color = "#b9b9c9";
    }

    if(rank == "Helper"){

        document.getElementById("Support").innerText = "tickets"
    } else if(rank == "Helper Manager"){

        document.getElementById("Support").innerText = "tickets"
    } else if(rank == "Admin"){

        document.getElementById("Support").innerText = "tickets"
        document.getElementById("staff").innerText = "Staff Office"
    } else if(rank == "Manager"){

        document.getElementById("Support").innerText = "tickets"
        document.getElementById("staff").innerText = "Staff Office"
    } else if(rank == "Founder"){

        document.getElementById("Support").innerText = "tickets"
        document.getElementById("staff").innerText = "Staff Office"
    }