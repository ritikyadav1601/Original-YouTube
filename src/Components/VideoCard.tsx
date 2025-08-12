export function VideoCard(props: any) {
    return (
        <div className="p-3 cursor-pointer">
            <img src={props.image} alt="photo" className="rounded-xl"/>

            <div className="grid grid-cols-12 p-2">
                <div className="col-span-2 ">
                    <img src={props.logo} alt="" className="rounded-4xl" />
                </div>
                <div className="col-span-10">
                    <div >
                        {props.title}
                    </div>
                    <div className="text-gray-400">
                        <p>{props.author}</p>
                        <p>{props.views} | {props.timestamp}</p>
                    </div>

                </div>
            </div>
        </div>
    )
}