function NavBar() {
  return (
    <div className="flex items-center justify-between p-5 bg-gray-100 text-white">
      <div>
        <img
          src="https://media.licdn.com/dms/image/v2/D5603AQF13zxdgvqovw/profile-displayphoto-crop_800_800/B56Z.ubw07GUAI-/0/1785337942477?e=1798675200&v=beta&t=RgnkGA3f2z5ZDddpmVdtZgXAVbIXiSuehlAJOEXzn5g"
          alt="ProfilePicture"
          className="w-8 h-8 rounded-full object-cover"
        />
      </div>
      <div className="w-fit bg-white text-black rounded-lg p-2">
        <select name="language" id="language">
          <option value="option1">Abuja, Nigeria</option>
          <option value="option2">Lagos, Nigeria</option>
          <option value="option3">Paris, France</option>
        </select>
      </div>
      <div>
        <img
          src="https://images.icon-icons.com/10965/PNG_WM/512/564785_notification-bell-icon.png"
          alt=""
          className="w-8 h-8 rounded-full object-cover"
        />
      </div>
    </div>
  );
}

export default NavBar;
