import { useSelector } from "react-redux"

const CountCard = () => {
  const count = useSelector((state: any) => state?.counter?.count)

  return (
    <div>
      <h1>This is Count Card : {count}</h1>
    </div>
  )
}

export default CountCard
