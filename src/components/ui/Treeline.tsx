// Fixed tree positions keep the landscape identical on the server and client.
const ridges = [
  [54, 64, 36, 48, 42, 30, 24, 31, 45, 55, 44, 66, 72, 58, 39, 52, 61, 72],
  [80, 58, 68, 43, 35, 27, 33, 24, 21, 35, 51, 42, 67, 76],
];

export function Treeline() {
  return <div className="treeline" aria-hidden="true">
    <i className="forest-moon"/>
    {ridges.map((heights, layer) => <div className="forest-ridge" key={layer}>
      {heights.map((height, index) => <i key={index} style={{ height: height + "%" }}/>)}
    </div>)}
    <div className="forest-lights"><i/><i/><i/></div>
  </div>;
}
