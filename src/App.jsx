import { useEffect, useState } from 'react'
import Bar from '../src/components/Bar'
import Head from './components/Head'
import days from '../expenses-chart-component-main/data.json'
import './App.css'

function calcBarHeight(num){
  return num * 2
}

function setCurrDayColor(day, currDay){
  return day === currDay? 'hsl(186, 34%, 65%)' : 'hsl(10, 79%, 65%)'
}

function setHoverColor(day,currDay){
  return day === currDay? 'hsl(187, 100%, 81%)' : 'hsl(10, 96%, 80%)'
}

const date = new Date();
const currDay = date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase().slice(0,3);

const bars = days.map((weekday, index) =><Bar
     key = {index} BarHeight = {calcBarHeight(weekday.amount)}  BarDay= {weekday.day}
     amount = {weekday.amount} color = {setCurrDayColor(weekday.day, currDay)} 
     HoverColor = {setHoverColor(weekday.day,currDay)}>
     </Bar> 
    )


function App() {
  return(
    <main>
    <Head balance = {'921.48'}></Head>
    <div className='mainCard'>
      
    <h1>Spending - Last 7 days</h1>
    <div>{bars}</div>
    <hr/>
    <section className="bottom">
      <div className="month-tot">
        <h3>Total this month</h3>
        <h1>$478.33</h1>
      </div>
      <div className="percent-left">
        <h4>+3.2%</h4>
        <h3>from last month</h3>
      </div>

    </section>
    </div>
    </main>
  )
 
}

export default App
