
import "./Title.css"

export const Title = () => {

    const style = (i: number) => {
        return {
            fontFamily: "Pixel Pusab, sans-serif",
            textTransform: "uppercase",
            animation: "wave 3s infinite",
            animationDelay: `${0.2 * i}s`
        }
    }


    return <div className="title">
        <span className="text-red-400" style={style(1)}>b</span>
        <span className="text-pink-300" style={style(2)}>b</span>
        <span className="text-orange-300" style={style(3)}>i&nbsp;</span>
        <span className="text-yellow-400" style={style(4)}>b</span>
        <span className="text-yellow-300" style={style(5)}>i</span>
        <span className="text-green-300" style={style(6)}>r</span>
        <span className="text-green-600" style={style(7)}>t</span>
        <span className="text-blue-300" style={style(8)}>h</span>
        <span className="text-blue-500" style={style(9)}>d</span>
        <span className="text-purple-400" style={style(10)}>a</span>
        <span className="text-purple-600" style={style(11)}>y</span>
    </div>

}