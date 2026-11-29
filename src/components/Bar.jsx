import '../App.css'
export default function Bar(props){
    
        const barStyle = {height: props.BarHeight , '--bar-color': props.color,
            '--bar-hover-color' : props.HoverColor
        }
               
        return(
            <div className="fullBar">
            <h4>${props.amount}</h4>
            <div className="bar"
            style={barStyle} >
                
                </div>
            <h3>{props.BarDay}</h3>
            </div>
        )

}

