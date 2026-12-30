function openNav() {
    (document.getElementById("myNav").style.width = "260px"), (document.getElementById("body-overlay").style.display = "block"), $("#myNav").removeClass("width"), $("#body-overlay").removeClass("opacity");
}
function closeNav() {
    (document.getElementById("myNav").style.width = "0"), (document.getElementById("body-overlay").style.display = "none");
}
$(document).ready(function () {
    new WOW().init(),
        $('.main_slider').owlCarousel({
            autoplay: true,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            dots: true,
            navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
            loop: true,
            lazyLoad: false,
            rtl: true,
            nav: true,
            margin: 0,
            responsive: {
                0: {
                    items: 1
                }
            }
        });

        $(document).mouseup(function (e) {
            var t = $(".sub-menu"),
                o = $("#myNav, .clicker");
            t.is(e.target) || 0 !== t.has(e.target).length || t.removeClass("show"), o.is(e.target) || 0 !== o.has(e.target).length || (o.addClass("width"), $("#body-overlay").addClass("opacity"));
        });

        mybutton = document.getElementById("myBtn");

        // When the user scrolls down 20px from the top of the document, show the button
        window.onscroll = function() {scrollFunction()};

        function scrollFunction() {
          if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
            mybutton.style.display = "block";
          } else {
            mybutton.style.display = "none";
          }
        }

        // When the user clicks on the button, scroll to the top of the document
        function topFunction() {
          document.body.scrollTop = 0; // For Safari
          document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
        }
});

// start countdown


$(document).ready(function(){
    //
  (function(e){
        e.fn.countdown = function (t, n){
            function i(){
                eventDate = Date.parse(r.date) / 1e3;
                currentDate = Math.floor(e.now() / 1e3);
                //
                if(eventDate <= currentDate){
                    n.call(this);
                    clearInterval(interval)
                }
                //
                seconds = eventDate - currentDate;
                days = Math.floor(seconds / 86400);
                seconds -= days * 60 * 60 * 24;
                hours = Math.floor(seconds / 3600);
                seconds -= hours * 60 * 60;
                minutes = Math.floor(seconds / 60);
                seconds -= minutes * 60;
                //
                days == 1 ? thisEl.find(".timeRefDays").text("Days") : thisEl.find(".timeRefDays").text("Days");
                hours == 1 ? thisEl.find(".timeRefHours").text("Hours") : thisEl.find(".timeRefHours").text("Hours");
                minutes == 1 ? thisEl.find(".timeRefMinutes").text("Minutes") : thisEl.find(".timeRefMinutes").text("Minutes");
                seconds == 1 ? thisEl.find(".timeRefSeconds").text("Seconds") : thisEl.find(".timeRefSeconds").text("Seconds");
                //
                if(r["format"] == "on"){
                    days = String(days).length >= 2 ? days : "0" + days;
                    hours = String(hours).length >= 2 ? hours : "0" + hours;
                    minutes = String(minutes).length >= 2 ? minutes : "0" + minutes;
                    seconds = String(seconds).length >= 2 ? seconds : "0" + seconds
                }
                //
                if(!isNaN(eventDate)){
                    thisEl.find(".days").text(days);
                    thisEl.find(".hours").text(hours);
                    thisEl.find(".minutes").text(minutes);
                    thisEl.find(".seconds").text(seconds)
                }
        else{
          errorMessage = "Invalid date. Example: 27 March 2015 17:00:00";
                    alert(errorMessage);
                    console.log(errorMessage);
                    clearInterval(interval)
                }
            }
            //
            var thisEl = e(this);
            var r = {
                date: null,
                format: null
            };
            //
            t && e.extend(r, t);
            i();
            interval = setInterval(i, 1e3)
        }
    })(jQuery);
    //
    $(document).ready(function(){
        function e(){
            var e = new Date;
            e.setDate(e.getDate() + 60);
            dd = e.getDate();
            mm = e.getMonth() + 1;
            y = e.getFullYear();
            futureFormattedDate = mm + "/" + dd + "/" + y;
            return futureFormattedDate
        }
        //
        $("#countdown").countdown({
            date: "18 May 2022 12:00:00", // change date/time here - do not change the format!
            format: "on"
        });
    });
});

// end countdown