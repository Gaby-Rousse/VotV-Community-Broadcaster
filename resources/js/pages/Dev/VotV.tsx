import SimpleBar from "simplebar-react";
import {Link} from "react-router";
import React from "react";

export default function VotV({ garbage }: {
    garbage: React.JSX.Element[];
}) {
    return (
        <div className="vcb p-2">
            <h1 className="title text-5xl">Title</h1>
            <h1 className="subtitle text-2xl">Subtitle</h1>
            <div className="actions flex flex-col gap-2 w-[50%]"><div>if the parent has: .actions, each actions will become buttons styled as following</div>
                <button>&lt;button&gt;</button>
                <Link to="/">&lt;Link&gt;</Link>
                <a>&lt;a&gt;</a>
            </div>
            <div className="mt-1">simply have another class parent or tag to customize their width, height and padding. </div>

            <div>SimpleBar (hover to see it):</div>

            <div>Vertical</div>
            <SimpleBar className="w-[45%] h-22">
                {garbage}
            </SimpleBar>
            <div>Horizontal</div>
            <SimpleBar className="w-[45%] h-22">
                <div className="flex mt-6 flex-row gap-2">{garbage}</div>
            </SimpleBar>


            <div>Palette:</div>
            <div className="flex flex-col gap-2">
                <div className="flex flex-row gap-2 items-center">
                    <div className="size-6 bg-(--votv-green) rounded-full"></div>
                    <div className="w-40">--votv-green</div>
                    <div>#04AA6D</div>
                    <div className="ml-5">Main color, mainly used for borders</div>
                </div>
                <div className="flex flex-row gap-2 items-center">
                    <div className="size-6 bg-(--votv-darkgreen) rounded-full"></div>
                    <div className="w-40">--votv-darkgreen</div>
                    <div>#04AA6D</div>
                    <div className="ml-5">Alternative color, mainly used for hovers</div>
                </div>
                <div className="flex flex-row gap-2 items-center">
                    <div className="size-6 bg-(--votv-url) rounded-full"></div>
                    <div className="w-40">--votv-url</div>
                    <div>#6FF7DB</div>
                    <div className="ml-5">For inline urls</div>
                </div>
            </div>



        </div>
    )
}
