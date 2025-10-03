import { useDispatch, useSelector } from "react-redux"
import CountCard from "./components/CountCard"
import { decriment, incriment, setValue } from "./redux/action/counterAction"

const App = () => {
  // const data = useSelector((state: any) => {
  //   return state?.counter?.count
  // })
  const data = useSelector((state: any) => state?.counter?.count)

  const dispatch = useDispatch()

  const handleIncriment = () => {
    dispatch(incriment())
  }

  const handleDecriment = () => {
    dispatch(decriment())
  }

  const handleReset = () => {
    dispatch(setValue(0))
  }

  return (
    <div>
      <CountCard />
      <h1>Count : {data}</h1>
      <button onClick={handleIncriment}>+</button>
      <button onClick={handleReset}>Reset</button>
      <button onClick={handleDecriment}>-</button>
    </div>
  )
}

export default App
