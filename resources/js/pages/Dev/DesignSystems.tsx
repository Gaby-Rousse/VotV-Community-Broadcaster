import React, {useEffect, useState} from "react";
import Tui from "./Tui.tsx";
import {Link} from "react-router";
import SimpleBar from "simplebar-react";
import MeadowButton from "../../components/MeadowButton.tsx";
import VotV from "./VotV.tsx";
import Meadow from "./Meadow.tsx";

export default function DesignSystems() {
    enum designs {VotV, Meadow, Tui}

    const [design, setDesign] = useState<designs>()
    const [description, setDescription] = useState(<div>Please select a Design you want to browse</div>)

    useEffect(() =>{
        if(design == designs.VotV)
            setDescription(<div className="flex flex-row w-full justify-between"><div>[.vcb] Home, Help, Credits, Changelog</div><div>CSS: vcb.css</div><div>Demo: /pages/Dev/VotV.tsx</div></div>)
        if(design == designs.Meadow)
            setDescription(<div className="flex flex-row w-full justify-between"><div>[.meadow] Upload and its various section + Inbox</div><div>CSS: meadow.css</div><div>Demo: /pages/Dev/Meadow.tsx</div></div>)
        if(design == designs.Tui)
            setDescription(<div className="flex flex-row w-full justify-between"><div>[.tui] Emails and admin pages</div><div>CSS: tui.css (emails use hardcoded style)</div><div>Demo: /pages/Dev/Tui.tsx</div></div>)
    },[design])

    const garbage = [];
    for (let i = 0; i < 100; i++) {
        garbage.push(<div key={i}>{i}</div>);
    }

    return (
    <div className="flex h-screen w-screen overflow-x-hidden flex-col">
        <div className="w-full m-2 flex flex-row gap-2 bg-black max-h-7">
            <CustomButton onClick={() => setDesign(designs.VotV)} text="VotV" selected={design == designs.VotV}/>
            <CustomButton onClick={() => setDesign(designs.Meadow)} text="Meadow" selected={design == designs.Meadow}/>
            <CustomButton onClick={() => setDesign(designs.Tui)} text="TUI" selected={design == designs.Tui}/>
            <div className="w-full text-white mr-4">
                {description}
            </div>
        </div>
        {design == designs.VotV && <VotV garbage={garbage}/>}
        {design == designs.Meadow && <Meadow garbage={garbage}/>}
        {design == designs.Tui && <Tui></Tui>}
    </div>
    )
}

function CustomButton({ onClick, text, selected }: {
    onClick: () => void;
    text: string;
    selected: boolean
}) {

    return (
    <button
        onClick={onClick}
        className={`px-3 rounded-lg border border-gray-400 shadow-sm hover:bg-gray-200
      ${selected ? "bg-pink-200 hover:bg-pink-200" : "bg-gray-100"}`}
    >
        {text}
    </button>
    )
}
