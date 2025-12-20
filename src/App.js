import Page1 from './pages/Page1'

const App = () => {
  return (
    <div className='main'>
      <div className='cover'>
        <h1>Desktop view only</h1>
        <h3>Small screen not supported. Try large screen</h3>
      </div>
      <Page1 />
    </div>
  )
}

export default App