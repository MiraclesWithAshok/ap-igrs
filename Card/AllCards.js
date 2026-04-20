import React from "react";
import Card from "./Card";
import "./allCards.css";
const AllCards=()=>{
    return(<>
    <div className="all-cards">
        <div className="all-cards-heading">
            <span>Online Services</span>
            </div>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-PDE.png" content="Document Entry & Registration"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-Societies.png" content="Societies"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-Firms.png" content="Firms"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-HMR.png" content="Hindu Marriage Registration"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-SMR.png" content="Special Marriage Registration"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-Echits.png" content="e-Chits"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-Notary.png" content="Notary"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-Grievance.png" content="Grievance Redressal"/>
        <Card img="https://registration.ap.gov.in/igrs/images/payment-icon.png" content="Payment"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Widget-PDE.png" content="EC, CC & MV Assistance"/>
        <Card img="https://registration.ap.gov.in/igrs/images/Services/Blue/SLotBooking_Blue.png" content="Slot Booking Service"/>



    </div>
    </>);
};
export default AllCards;