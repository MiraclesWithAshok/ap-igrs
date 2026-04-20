import "./sampleNav.css";
import Menu from "./Menu";
import {useState} from "react";
const SampleNav = () => {
 const menuItems = [
    {
      name: "About Us",
      children: [
        { name: "Introduction" },
        { name: "Department Functionalities" },
        { name: "Organization Structure" },
        { name: "Cadre Strength" },
      ],
    },
    {
      name: "Act & Rules",
      children: [
        {
          name: "Registration",
          children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            { name: "Forms" },
          ],
        },
        {
          name: "Stamp",
          children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            { name: "Forms" },
          ],
        },
        {
          name: "Hindu Marriage",
          children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            {
              name: "Forms",
              children: [
                { name: "Application Form" },
                { name: "Others" },
              ],
            },
          ],
        },
        { name: "Special Marriage" },
        { name: "Christian Marriage" },
        { name: "Notaries" },
        { name: "Partnership" },
        { name: "Societies" },
        { name: "Chit Fund" },
      ],
    },
    {
      name: "Legal Module",
      children: [
        { name: "Court Cases" },
        { name: "Judgements" },
        { name: "Orders" },
      ],
    },
    {
      name: "FAQs",
      children: [
        { name: "General Queries" },
        { name: "Registration Queries" },
        { name: "EC & CC Queries" },
      ],
    },
    {
      name: "Values & Rates",
      children: [
        { name: "Market Value" },
        { name: "Stamp Duty & Fees" },
        { name: "Guideline Values" },
      ],
    },
    {
      name: "RTI Act",
      children: [
        { name: "RTI Officers" },
        { name: "RTI Applications" },
        { name: "Disclosures" },
      ],
    },
    {
      name: "Tenders",
      children: [
        { name: "Open Tenders" },
        { name: "Closed Tenders" },
      ],
    },
    {
      name: "Download",
      children: [
        { name: "Forms" },
        { name: "Documents" },
        { name: "Notifications" },
      ],
    },
    {
      name: "EC & CC Services",
      children: [
        { name: "Encumbrance Certificate" },
        { name: "Certified Copy" },
      ],
    },
    {
      name: "Find SRO",
      children: [
        { name: "By District" },
        { name: "By Mandal" },
      ],
    },
    {
      name: "Document Templates",
      children: [
        { name: "Sale Deed" },
        { name: "Gift Deed" },
        { name: "Mortgage" },
      ],
    },
    {
      name: "E-Stamp",
      children: [
        { name: "e-Stamp Information" },
        { name: "Stockists" },
      ],
    },
    {
      name: "Circulars",
      children: [
        { name: "Department Circulars" },
        { name: "Instructions" },
      ],
    },
  ];
  const[openKey,setOpenKey]=useState("");

  

  return (<>
  <ul className="navmenu-screen1">
    {menuItems.map((parent,index)=>{return(
      <>
      <Menu parent={parent}  path={`${index}`} openKey={openKey} setOpenKey={setOpenKey}/>
      </>
      

    )})}
  </ul>

  </>
   
  );
};

export default SampleNav;