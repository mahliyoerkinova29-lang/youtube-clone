import React from "react";
import user from "../../assets/user.png";
import { useParams } from "react-router-dom";

function PLayVideo() {

  const { categoryId, videoId } = useParams()
  console.log(categoryId, videoId);
  

  return (
    <>
      <div className="flex flex-col  gap-y-[20px] w-[60%] mt-[20px] ml-[20px]">
        <iframe
          width="900"
          height="500"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
        <h2>Who can escape Zombies but they get Faster every time 💀💨</h2>
        <div className="flex  justify-between items-center">
          <p>35413480 Views • 5 days ago</p>
          <div className="flex items-center gap-x-[15px]">
            <div className="flex items-center gap-x-[10px]">
              <i class="fas fa-thumbs-up"></i>
              <p>820500</p>
            </div>
            <div className="flex items-center gap-x-[10px]">
              <i class="fas fa-thumbs-down"></i>
              <p>820500</p>
            </div>
            <div className="flex items-center gap-x-[10px]">
              <i class="fas fa-share"></i>
              <p>820500</p>
            </div>
            <div className="flex items-center gap-x-[10px]">
              <i class="far fa-bookmark"></i>
              <p>820500</p>
            </div>
          </div>
        </div>
        <hr />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-x-[15px]">
            <img src={user} alt="" className="w-[50px] rounded-full" />
            <div className="flex flex-col">
              <span>Profile Name</span>
              <span>6830000 Subscribers</span>
            </div>
          </div>
          <div>
            <button className="bg-red-500 text-white py-[8px] px-[40px] rounded-[20px]">
              Subscribe
            </button>
          </div>
        </div>

        <hr />

        <div className="flex items-center gap-x-[15px]">
          <img src={user} alt="" className="w-[50px] rounded-full"/>
          <div>
            <span>
              <b>@DailyRelatableClips-w5s</b> 1 minutes ago
            </span>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi,
              odio.
            </p>
            <div className="flex gap-x-[10px]">
              <div>
                <i class="fas fa-thumbs-up"></i>
                <span>0</span>
              </div>
              <div>
                <i class="fas fa-thumbs-down"></i>
                <span>0</span>
              </div>
            </div>
          </div>
        </div>
         <div className="flex items-center gap-x-[15px]">
          <img src={user} alt="" className="w-[50px] rounded-full"/>
          <div>
            <span>
              <b>@DailyRelatableClips-w5s</b> 1 minutes ago
            </span>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi,
              odio.
            </p>
            <div className="flex gap-x-[10px]">
              <div>
                <i class="fas fa-thumbs-up"></i>
                <span>0</span>
              </div>
              <div>
                <i class="fas fa-thumbs-down"></i>
                <span>0</span>
              </div>
            </div>
          </div>
        </div>
         <div className="flex items-center gap-x-[15px]">
          <img src={user} alt="" className="w-[50px] rounded-full"/>
          <div>
            <span>
              <b>@DailyRelatableClips-w5s</b> 1 minutes ago
            </span>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi,
              odio.
            </p>
            <div className="flex gap-x-[10px]">
              <div>
                <i class="fas fa-thumbs-up"></i>
                <span>0</span>
              </div>
              <div>
                <i class="fas fa-thumbs-down"></i>
                <span>0</span>
              </div>
            </div>
          </div>
        </div>
         <div className="flex items-center gap-x-[15px]">
          <img src={user} alt="" className="w-[50px] rounded-full"/>
          <div>
            <span>
              <b>@DailyRelatableClips-w5s</b> 1 minutes ago
            </span>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi,
              odio.
            </p>
            <div className="flex gap-x-[10px]">
              <div>
                <i class="fas fa-thumbs-up"></i>
                <span>0</span>
              </div>
              <div>
                <i class="fas fa-thumbs-down"></i>
                <span>0</span>
              </div>
            </div>
          </div>
        </div>
         <div className="flex items-center gap-x-[15px]">
          <img src={user} alt="" className="w-[50px] rounded-full"/>
          <div>
            <span>
              <b>@DailyRelatableClips-w5s</b> 1 minutes ago
            </span>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi,
              odio.
            </p>
            <div className="flex gap-x-[10px]">
              <div>
                <i class="fas fa-thumbs-up"></i>
                <span>0</span>
              </div>
              <div>
                <i class="fas fa-thumbs-down"></i>
                <span>0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PLayVideo;
