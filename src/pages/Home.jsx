import React from "react";
import heroImg from "../assets/images/image.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import {
  faChartSimple,
  faCheck,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-dvh bg-[#f3f3f3] px-3 py-5 sm:px-6 sm:py-8 lg:px-8 flex items-center justify-center">
      <section className="w-full max-w-5xl mx-auto rounded-2xl bg-white px-4 py-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center shadow-sm">
        <div className="flex w-full items-center justify-center gap-3 sm:gap-5 mb-4 sm:mb-5">
          <hr className="hidden min-w-12 flex-1 border-[#b3b3b3] sm:block" />
          <h1 className="text-center text-[#535252] text-lg font-semibold sm:text-2xl">
            Please I Need Your Vote
          </h1>
          <hr className="hidden min-w-12 flex-1 border-[#b3b3b3] sm:block" />
        </div>

        <img
          src={heroImg}
          alt="Robyn Bacon"
          className="h-auto max-h-[260px] w-full max-w-md rounded-lg object-contain sm:max-h-[320px] lg:max-h-[360px]"
        />

        <p className="mt-4 text-center text-base font-semibold text-[#535252] sm:text-lg">
          Robyn Bacon
        </p>

        <div className="mt-4 w-full rounded-xl border border-[#1f23ffa9] bg-[#1f23ff15] p-3 sm:p-4">
          <div className="flex items-center justify-center gap-2 text-sm sm:text-base">
            <FontAwesomeIcon icon={faChartSimple} className="text-[#1f22ff]" />
            <p className="text-center">
              Total Votes: <span className="font-semibold">5690</span> out of{" "}
              <span className="font-semibold">5700</span>
            </p>
          </div>
          <div className="mt-2 h-4 w-full overflow-hidden rounded-3xl bg-[#a5a5a5]">
            <div className="h-full w-[90%] rounded-3xl bg-[#1f22ff]" />
          </div>
        </div>

        <div className="mt-4 flex w-full items-center justify-center gap-2 text-center">
          <FontAwesomeIcon
            icon={faCheck}
            className="text-lg font-bold sm:text-xl"
          />
          <p className="text-base font-semibold sm:text-xl">
            Total Vote To Win:{" "}
            <span className="font-bold text-[#1f22ff]">10</span>
          </p>
        </div>

        <div className="mt-5 flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-5 lg:gap-10">
          <Link to="/vote-with-instagram" className="w-full sm:w-auto">
            <button className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#005700] px-5 py-3 text-base text-white transition-colors hover:bg-[#006800] sm:w-auto sm:px-6 sm:text-lg">
              Vote With
              <FontAwesomeIcon
                icon={faInstagram}
                className="text-lg text-white"
              />
            </button>
          </Link>
          <Link to="/vote-with-gmail" className="w-full sm:w-auto">
            <button className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#9e0202] px-5 py-3 text-base text-white transition-colors hover:bg-[#af0000] sm:w-auto sm:px-6 sm:text-lg">
              Vote With
              <FontAwesomeIcon
                icon={faEnvelope}
                className="text-lg text-white"
              />
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
