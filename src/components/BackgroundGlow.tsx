const BackgroundGlow = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <div className="absolute top-[-200px] left-[20%] w-[600px] h-[600px]
      bg-purple-500 opacity-20 blur-[180px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[20%] w-[600px] h-[600px]
      bg-blue-500 opacity-20 blur-[180px] rounded-full" />

    </div>
  )
}

export default BackgroundGlow