# Frontend Mentor - Expenses chart component solution

This is a solution to the [Expenses chart component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/expenses-chart-component-e7yJBUdjwt). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)


**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the bar chart and hover over the individual bars to see the correct amounts for each day
- See the current day’s bar highlighted in a different colour to the other bars
- View the optimal layout for the content depending on their device’s screen size
- See hover states for all interactive elements on the page
- **Bonus**: Use the JSON data file provided to dynamically size the bars on the chart

### Screenshot
- Desktop 
![](../Screenshot%202026-11-29%20at%2017-34-41%20chart.png)



### Links

- Solution URL: [Github repo](https://github.com/Moonbaboon3/Chart_challenge)
- Live Site URL: [vercel app](https://chart-challenge-brown.vercel.app/)

## My process
- After graduating 2 months ago , I needed to refresh my react programming skills . Initially started with react js settup project .
- After that I studied the design sample images and from it decided which html componenet to be set as react component , the props regarding the dynamic data.
- I coded simple Bar.jsx to be used in App.jsx so as to layout the basic design of the website such as the display properties and size adjustments.
- Now for dynammic rendering of data I imported the data from data.json file.  From it I used to set the day's amount spent and using amount as parameter I created a function to calculate the height of the bar and return it to be used as input for props.BarHeight .
- For the daily amount spend hover requirement , I thought of using display none as default property of the element and have display block with hover, but positioning issues and quirky movement of other bar elements where found so I had to resort to visibility property in css.
- Now for displaying current day bar with different highlighted color, I used Date() function from js to extract local weekday and trimmed to first 3 char. For the dynamic color to I built functions that get default color and highlighted color.
- And Viola


### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library


### What I learned

- How to make use of css variables to dynamically style elements 
- Using react stories to individually style component 

### Continued development

For future projects I will put greater focus on accessibility and documenting each step in real time



### Useful resources

- [React js documentation](https://react.dev/learn/passing-props-to-a-component) - Passing props to components 


### AI Collaboration

- I used google gemini with learning how to approach styling issues I encountered such as bar hover and how to display the current amount without affecting other elements display using visibility property instead. Initially i thought position property might work but each bar can have different height .
- Also used gemini to ask and validate about inline styling for the bars and how I can use variables to be defined in .jsx component instead of using constant value


## Author

- Website - [Mohammed Abdallah Ahmed Abdelrhman](https://github.com/Moonbaboon3)


