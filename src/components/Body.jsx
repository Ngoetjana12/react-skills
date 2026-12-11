function Body() {
  return (
    <div className="bg-gray-100 mt-0 px-2">
      <div className="w-full text-left">
        <h1 className="text-3xl leading-tight !text-black">
          Health solutions <br /> made simple
        </h1>
      </div>

      <div className="w-full flex items-center bg-white rounded-lg px-3 py-1.5 shadow-sm">
        <div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="2em"
          height="3em"
          viewBox="0 0 24 24"
        >
          <title>magnifier-outline</title>
          <path
            fill="currentColor"
            fill-rule="evenodd"
            d="M11.5 2.75C6.66751 2.75 2.75 6.66751 2.75 11.5C2.75 16.3325 6.66751 20.25 11.5 20.25C16.3325 20.25 20.25 16.3325 20.25 11.5C20.25 6.66751 16.3325 2.75 11.5 2.75ZM1.25 11.5C1.25 5.83908 5.83908 1.25 11.5 1.25C17.1609 1.25 21.75 5.83908 21.75 11.5C21.75 14.0605 20.8111 16.4017 19.2589 18.1982L22.5303 21.4697C22.8232 21.7626 22.8232 22.2374 22.5303 22.5303C22.2374 22.8232 21.7626 22.8232 21.4697 22.5303L18.1982 19.2589C16.4017 20.8111 14.0605 21.75 11.5 21.75C5.83908 21.75 1.25 17.1609 1.25 11.5Z"
            clip-rule="evenodd"
          />
        </svg>
        </div>


        <input
          className="bg-white p-2 border-none rounded-lg"
          type="text"
          placeholder="Health packages"
        />

        <div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="3em"
          height="2em"
          viewBox="0 0 48 48"
          className="bg-gray-200 p-2 rounded-lg"
        >
          <title>options-48-regular</title>
          <path
            fill="currentColor"
            d="M17.75 29.5a6.25 6.25 0 0 1 6.125 5H42.75a1.25 1.25 0 1 1 0 2.5H23.875a6.252 6.252 0 0 1-12.25 0H5.25a1.25 1.25 0 1 1 0-2.5h6.375c.58-2.853 3.101-5 6.125-5m0 2.5a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5m12.5-26a6.25 6.25 0 0 1 6.125 5h6.375a1.25 1.25 0 1 1 0 2.5h-6.375a6.252 6.252 0 0 1-12.25 0H5.25a1.25 1.25 0 1 1 0-2.5h18.875c.58-2.853 3.101-5 6.125-5m0 2.5a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5"
          />
        </svg>
        </div>

      </div>
    </div>
  );
}

export default Body;
