import React from "react";
import { useGeolocated } from "react-geolocated";
// import * as moment from "moment";


export type LatLong = {
    latitude: number;
    longitude: number;
}

const getDistanceFromLatLonInKm = (start: LatLong, end: LatLong) =>  {
    const deg2rad = (deg: number) => deg * (Math.PI / 180);
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(end.latitude - start.latitude);
    const dLon = deg2rad(end.longitude - start.longitude);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(start.latitude)) * Math.cos(deg2rad(end.latitude)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
}


const getBearingFromTwoPoints = (start: LatLong, end: LatLong) => {
    const y = Math.sin(end.longitude-start.longitude) * Math.cos(end.latitude);
    const x = Math.cos(start.latitude)*Math.sin(end.latitude) -
        Math.sin(start.latitude)*Math.cos(end.latitude)*Math.cos(end.longitude-start.longitude);
    const theta = Math.atan2(y, x);
    return (theta*180/Math.PI + 360) % 360; // bearing in degrees
}

const getCompassArrowRotation = (heading: number | null, bearing: number) => {
    if (!heading) return 0;
    if (heading >= bearing) return Math.round(heading - bearing)
    if (bearing > heading) return Math.round(bearing - heading)
}


const UpArrow = () => {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
    </svg>
}

export interface GeolocatorProps {
    destination: LatLong;
}

const Geolocator = (props: GeolocatorProps) => {
    const onGeolocationError = (positionError?: GeolocationPositionError) => {
        console.log(positionError?.message);
    }
    const { coords, isGeolocationAvailable, isGeolocationEnabled, positionError, timestamp } =
        useGeolocated({
            positionOptions: {
                enableHighAccuracy: true,
                // maximumAge: 0,
                // timeout: 5000,
            },
            isOptimisticGeolocationEnabled: true,
            userDecisionTimeout: 5000,
            watchPosition: true,
            onError: onGeolocationError,
        });

    if (positionError) console.log(positionError.message);




    return !isGeolocationAvailable ? (
        <div>Your browser does not support Geolocation</div>
    ) : !isGeolocationEnabled ? (
        <div>Geolocation is not enabled</div>
    ) : coords ? (
        <table>
            <tbody>
            <tr>
                <td>latitude</td>
                <td>{coords.latitude}</td>
            </tr>
            <tr>
                <td>longitude</td>
                <td>{coords.longitude}</td>
            </tr>
            <tr>
                <td>altitude</td>
                <td>{coords.altitude}</td>
            </tr>
            <tr>
                <td>heading</td>
                <td>{coords.heading ?? "N/A"}</td>
            </tr>
            <tr>
                <td>
                    <div className={`rotate-${coords.heading ? Math.round(coords.heading) : 0}`}>
                        <UpArrow />
                    </div>
                </td>
            </tr>
            <tr>
                <td>speed</td>
                <td>{coords.speed ?? "N/A"}</td>
            </tr>
            <tr>
                <td>distance</td>
                <td>{getDistanceFromLatLonInKm( {latitude: coords.latitude, longitude: coords.longitude} as LatLong, props?.destination)} km</td>
            </tr>
            <tr>
                <td>bearing</td>
                <td>
                    {getBearingFromTwoPoints({latitude: coords.latitude, longitude: coords.longitude} as LatLong, props.destination)}
                </td>
            </tr>
            <tr>
                <td>
                    <div className={`rotate-${Math.round(getBearingFromTwoPoints({latitude: coords.latitude, longitude: coords.longitude} as LatLong, props.destination))}`}>
                        <UpArrow />
                    </div>
                </td>
            </tr>
            <tr>
                <td>compass</td>
                <td>{ getCompassArrowRotation(coords?.heading,
                    getBearingFromTwoPoints({latitude: coords.latitude, longitude: coords.longitude} as LatLong, props.destination))}
                </td>
            </tr>
            <tr>
                <td>
                    <div className={`rotate-${getCompassArrowRotation(coords?.heading,
                        getBearingFromTwoPoints({latitude: coords.latitude, longitude: coords.longitude} as LatLong, props.destination))}`}>
                        <UpArrow />
                    </div>
                </td>
            </tr>
            <tr className={'text-grey-600'}>
                <td >last updated</td>
                {/*<td>{moment(timestamp).format('MMMM Do YYYY, h:mm:ss a')}</td>*/}
            </tr>
            </tbody>
        </table>


    ) : (
        <div>Getting the location data&hellip; </div>
    );
};

export default Geolocator;