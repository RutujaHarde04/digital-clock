 function loadClock(){
        const hourElement = document.getElementById("hours");
        const minuteElement = document.getElementById("minutes");
        const secondElement = document.getElementById("seconds");
        const amPmElement = document.getElementById("amPm");

        const date = new Date();

        let hours=date.getHours();
        let hoursIn12 = hours >12 ?hours-12  : hours;
        hoursIn12= hoursIn12<10 ? "0"+hoursIn12 : hoursIn12;


        let amPm = date.getHours() >=12 ? "PM" : "AM"

        let minutes = date.getMinutes();
        minutes= minutes<10 ? "0"+ minutes : minutes;

        let seconds = date.getSeconds();
       seconds = seconds<10 ? "0"+ seconds : seconds;

        hourElement.innerHTML = hoursIn12;
        minuteElement.innerHTML = minutes;
        secondElement.innerHTML = seconds;
        amPmElement.innerHTML =  amPm;

      }
      setInterval(loadClock, 1000);
