"use strict";
/*    JavaScript 7th Edition
      Module 12
      Project 3

      Code for an FAQ section
      Author: Chris Cantin
      Date: 5-1-24  

      Filename: FAQ.js
*/

$(document).ready(function() {
    $(".question").click(function() {
        var answer = $(this).next(".answer");
        answer.slideToggle(500);

        var icon = $(this).find("img");
        var src = icon.attr("src");
        if (src === "images/plus.png") {
            icon.attr("src", "images/minus.png");
        } else {
            icon.attr("src", "images/plus.png");
        }
    });
});


