# Frontend Mentor - Time tracking dashboard

![Design preview for the Time tracking dashboard coding challenge](./preview.jpg)

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

### Links

- Live Site URL: [My solution on GitHub Pages](https://andreipsarev.github.io/time-tracking-dashboard/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- JavaScript for interactive tabs

### What I learned

- How to build a fully responsive dashboard using **Flexbox** and **CSS Grid**.
- How to toggle between different data views (Daily, Weekly, Monthly) using **JavaScript**.
- How to structure semantic HTML for better accessibility and maintainability.
- Implemented **hover states** for buttons and cards to improve UX.

Example of toggling stats with JS:

```js
const tabs = document.querySelectorAll(".timeframe-btn");
const cards = document.querySelectorAll(".card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const timeframe = tab.dataset.timeframe;

    cards.forEach((card) => {
      card.querySelector(".current").textContent =
        card.dataset[timeframe + "Current"];
      card.querySelector(".previous").textContent =
        card.dataset[timeframe + "Previous"];
    });
  });
});
```

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
