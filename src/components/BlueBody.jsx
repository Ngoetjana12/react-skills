function BlueBody() {
  return (
    <div className="px-4 bg-gray-100">
      <div className="blue-body">
        <h2 className="bg-gray-100 text-left !text-black">
          Upcoming Schedule
        </h2>
      </div>

      <div className="bg-blue-400 text-white p-3 rounded-lg flex flex-col gap-3">

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="https://media.licdn.com/dms/image/v2/D5603AQF13zxdgvqovw/profile-displayphoto-crop_800_800/B56Z.ubw07GUAI-/0/1785337942477?e=1798675200&v=beta&t=RgnkGA3f2z5ZDddpmVdtZgXAVbIXiSuehlAJOEXzn5g"
              alt="ProfilePicture"
              className="w-10 h-10 rounded-full object-cover shrink-0"
            />

            <div className="text-left leading-tight">
              <h3 className="font-bold">Elizabeth Henry</h3>
              <p className="text-sm text-blue-100">Noxin care Hospital</p>
            </div>
          </div>

          <div className="shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2em"
              height="2em"
              viewBox="0 0 24 24"
            >
              <title>phone</title>
              <path
                fill="none"
                stroke="currentColor"
                strokeDasharray="62"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 3c0.5 0 2.5 4.5 2.5 5c0 1 -1.5 2 -2 3c-0.5 1 0.5 2 1.5 3c0.39 0.39 2 2 3 1.5c1 -0.5 2 -2 3 -2c0.5 0 5 2 5 2.5c0 2 -1.5 3.5 -3 4c-1.5 0.5 -2.5 0.5 -4.5 0c-2 -0.5 -3.5 -1 -6 -3.5c-2.5 -2.5 -3 -4 -3.5 -6c-0.5 -2 -0.5 -3 0 -4.5c0.5 -1.5 2 -3 4 -3Z"
              >
                <animate
                  fill="freeze"
                  attributeName="stroke-dashoffset"
                  dur="0.6s"
                  values="62;0"
                />
              </path>
            </svg>
          </div>
        </div>


        <div className="flex flex-wrap items-center justify-between gap-2 text-sm border-t border-blue-400/50 pt-2">
          <div className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              <title>calendar</title>
              <path
                fill="currentColor"
                d="M19 19H5V8h14m-3-7v2H8V1H6v2H5c-1.11 0-2 .89-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1V1m-1 11h-5v5h5z"
              />
            </svg>
            <p>November 30 2024</p>
          </div>

          <div className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              <title>time-line</title>
              <path
                fill="currentColor"
                d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10m0-2a8 8 0 1 0 0-16a8 8 0 0 0 0 16m1-8h4v2h-6V7h2z"
              />
            </svg>
            <p>10:00 to 13:00 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlueBody;