import './App.css'
import useToggle from './hooks/useToggle'
import useCounter from './hooks/useCounter'
import useCounterWithStep from './hooks/useCounterWithStep'
import useInput from './hooks/useInput';
import useTextarea from './hooks/useTextarea';
import useLocalStorageState from './hooks/useLocalStorageState';
import useSessionStorageState from './hooks/useSessionStorageState';
import usePrevios from './hooks/usePrevios';
import useDebouncedValue from './hooks/useDebouncedValue';
import useThrottleValue from './hooks/useThrottleValue';
import useInterval from './hooks/useInterval';
import useTimeout from './hooks/useTimeout';
import useDocumentTitle from './hooks/useDocumentTitle';

function App() {
  const {val, toggle, setTrue, setFalse} =useToggle(true);
  // const  { num, inc, dec, reset } = useCounter(5);
  const  { num, inc, dec, reset } = useCounterWithStep(3,5)
  const { content, onChange, setValue, Reset } = useInput('abc')
  const { Xcontent, XonChange, XsetValue, XReset } = useTextarea('123')
  const { local, setValueLocal, remove } = useLocalStorageState('test','abcde')
  const { Slocal, setValueLocalS, removeS } = useSessionStorageState('session', 123)
  const {priv, setPrive} = usePrevios(123)
  const {deb, back} = useDebouncedValue('abc', 1000)
  const {thorll, throttle} = useThrottleValue('abc', 1500)
  const {inter, start, stop, isRunning} = useInterval(()=>{console.log(123);
  }, 1000, false)
  const { run, cancel, isScheduled}  = useTimeout(()=>{console.log('abc');
  }, 1000, false);
  const {title} =useDocumentTitle()
  return (
    <>
      <section>
        <h1>Tuggle: {String(val)}</h1>
        
        <br />
        <button onClick={toggle}>toggle</button>
        <button onClick={setTrue}>set True</button>
        <button onClick={setFalse}>set False</button>
      </section>
      <hr />
      <section>
        <h1>Nuber: {num}</h1>
        <button onClick={inc}>incrase</button>
        <button onClick={dec}>decrase</button>
        <button onClick={reset}>reset</button>
      </section>
      <hr />
      <section>
        <h1>Text: {content}</h1>
        <input type="text" onChange={(e)=>onChange(e.target.value)} />
        <button onClick={setValue}>Original value</button>
        <button onClick={Reset}>reset</button>
      </section>
      <hr />
      <section>
        <h1>Text: {Xcontent}</h1>
        <textarea onChange={(e)=>XonChange(e.target.value)} />
        <button onClick={XsetValue}>Original value</button>
        <button onClick={XReset}>reset</button>
      </section>
      <hr />
      <section>
        <h1>SavingData:{local}</h1>
        <input type="text" onChange={(e)=>setValueLocal(e.target.value)} />
        <button onClick={remove}>remove</button>
      </section>
      <hr />
      <section>
        <h1>SavingData:{Slocal}</h1>
        <input type="text" onChange={(e)=>setValueLocalS(e.target.value)} />
        <button onClick={removeS}>remove</button>
      </section>
      <hr />
      <section>
        <h1>currect Value:</h1>
        <input type="text" onChange={e=>{setPrive(e.target.value)}}/>
        <h1>Privies Value:{priv}</h1>
      </section>
      <hr />
      <section>
        <h1>{deb}</h1>
        <input type='text' onChange={(e)=>back(e.target.value)}/>
      </section>
      <hr />
      <section>
      <h1>{thorll}</h1>
       <input type='text' onChange={(e)=>throttle(e.target.value)}/>
       </section>
       <hr />
       <section>
        <h1>{inter}</h1>
        <button onClick={start}>start</button>
        <button onClick={stop}>stop</button>
        <button onClick={isRunning}>is running?</button>
       </section>
       <hr />
       <section>
        <button onClick={run}>run</button>
        <button onClick={cancel}>cencel</button>
        <button onClick={isScheduled}>is scheduled?</button>
       </section>
       <hr />
      <section>
        <h1>Title:{title}</h1>
      </section>
      <hr />
    </>
  )
}

export default App
