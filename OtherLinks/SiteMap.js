import "./siteMap.css";
import InnerSiteMap from "./InnerSiteMap";
import { useState } from "react";
const SiteMap=()=>{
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
        { name: "Special Marriage", children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            { name: "Forms" },
          ], },
        { name: "Christian Marriage" , children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            { name: "Forms" },
          ],},
        { name: "Notaries", children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            { name: "Forms" },
          ], },
        { name: "Partnership", children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            { name: "Forms" },
          ], },
        { name: "Societies", children: [
            { name: "Act" },
            { name: "Rules" },
            { name: "Important Circulars" },
            { name: "Forms" },
          ], },
        { name: "Chit Fund", },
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
    
    },
  ];
  let firstLevelParents=[];
  menuItems.map((parent,index)=>{
firstLevelParents.push(parent.name);
  });
  
  const [openKey,setOpenKey]=useState("")
    return(<>
    <h1>siteMap</h1>
   <ul className="siteMap-parent-container">
    {
        menuItems.map((parent,index)=>(
            <InnerSiteMap
            key={index}
            path={`${index}`}
            parent={parent}
            openKey={openKey}
            setOpenKey={setOpenKey}
            firstLevelParents={firstLevelParents}
            level={1}
            />

        ))
    }
   </ul>

    </>);
};
export default SiteMap;