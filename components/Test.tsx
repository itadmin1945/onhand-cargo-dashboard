interface TestProps {
    val1 : string
    val2 : number
}


export default function Test({
    val1,
    val2,
}:  TestProps) {
    return(
        <div>
            <h1>{val1}</h1>
            <h1>{val2}</h1>
        </div>

    );
}