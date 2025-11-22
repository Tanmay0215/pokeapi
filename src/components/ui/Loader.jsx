import loadingGif from '../../assets/loader.gif';

function Loader() {
  return (
    <div className="flex justify-center items-center p-4">
      <img
        src={loadingGif}
        alt="Loading..."
        className='w-24 h-24 object-contain'
      />
    </div>
  )
}

export default Loader
