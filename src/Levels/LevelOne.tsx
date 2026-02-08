import type {LatLong} from "../Geolocator/Geolocator.tsx";
import {Compass} from "../Geolocator/Compass.tsx";
import {Title} from "../share/Title.tsx";
import {useEffect, useState} from "react";




const sleep = (ms: number) =>
    new Promise(resolve => setTimeout(resolve, ms));


export const LevelOne = () => {


    const contentText = "The time is now. \nThe moment has come.\nto get past your twenties, \nand look towards thirty-one. \n" +
        "Don't be sad \nbecause you're still free. \nAnd right now we'll go and grab a coffee! \n" +
        "If you do not fret and do not hustle, \nyou'll also get a pastry in Six Russel!"

    const contentArray = contentText.split("")

    const destination: LatLong = {
        latitude: -42.882335,
        longitude: 147.333583
    }

    const [content, setContent] = useState<string>("")
    const [done, setDone] = useState<boolean>(false)


    useEffect(() => {
        async function whatever() {
            let contentState = ""
            for (let i = 0; i < contentArray.length; i++) {
                contentState = `${contentState}${contentArray[i]}`
                setContent(contentState)
                await sleep(75)
            }
        }
        function complete() {
            setDone(true)
        }

        if (content.length === 0) {
            whatever().finally(() => complete())
        }
    })

    return <>
        <div className="w-full" text-gray-600>
            <Title />
        </div>

        <div className="w-full border-4 border-gray-600 p-4 pt-6 pb-6">
            <p className="text-l text-gray-600" style={{
                whiteSpace: "pre-line",
                fontFamily: "Pixel Pusab, sans-serif",
            }}>{content}</p>
        </div>

        { done ?  <div className="w-full p-4">
            <Compass destination={destination} />
        </div> : <></>}

    </>
}