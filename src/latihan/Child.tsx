import GrandChild from './GrandChild';

// Component Child
function Child() {
  return (
    <div className="p-10 bg-blue-200">
      {/*<p>Nilai count di Child dari Parent: {props.count}</p>*/}
      <GrandChild />
    </div>
  );
}

export default Child;
