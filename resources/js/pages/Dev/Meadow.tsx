import React from "react";
import MeadowButton from "../../components/MeadowButton.tsx";
import SimpleBar from "simplebar-react";

export default function Meadow({ garbage }: {
    garbage: React.JSX.Element[];
}) {
    return (
    <div className="meadow p-2">
        <div className="actions flex flex-col gap-2 w-[50%]"><div>For buttons, use component &lt;MeadowButton&gt;</div>
            <div>See MeadowButtonProps for all parameters</div>
            <MeadowButton className="w-25 h-10" text="Click me" animated />
        </div>
        <div className="mt-10">SimpleBar:</div>

        <div>Vertical</div>
        <SimpleBar className="w-[45%] h-22">
            {garbage}
        </SimpleBar>
        <div>Horizontal</div>
        <SimpleBar className="w-[45%] h-22">
            <div className="flex mt-6 flex-row gap-2">{garbage}</div>
        </SimpleBar>


        <div className="mt-5">Palette:</div>
        <div className="flex flex-col gap-2">
            <div className="flex flex-row gap-2 items-center">
                <div className="size-6 bg-(--meadow-yellow) rounded-full"></div>
                <div className="w-40 tracking-wide">--meadow-yellow</div>
                <div>#04AA6D</div>
                <div className="ml-5">Main color</div>
            </div>
            <div className="flex flex-row gap-2 items-center">
                <div className="size-6 bg-(--meadow-teal) rounded-full"></div>
                <div className="w-40 tracking-wide">--meadow-teal</div>
                <div>#04AA6D</div>
                <div className="ml-5">Active color</div>
            </div>
            <div className="flex flex-row gap-2 items-center">
                <div className="size-6 bg-(--meadow-purple) rounded-full"></div>
                <div className="w-40 tracking-wide">--meadow-purple</div>
                <div>#04AA6D</div>
                <div className="ml-5">Additional color</div>
            </div>
            <div className="flex flex-row gap-2 items-center">
                <div className="size-6 bg-(--meadow-red) rounded-full"></div>
                <div className="w-40 tracking-wide">--meadow-red</div>
                <div>#04AA6D</div>
                <div className="ml-5">Warning color</div>
            </div>
            <div className="flex flex-row gap-2 items-center">
                <div className="size-6 bg-(--meadow-green) rounded-full"></div>
                <div className="w-40 tracking-wide">--meadow-green</div>
                <div>#04AA6D</div>
                <div className="ml-5"></div>
            </div>
        </div>
    </div>)
}
