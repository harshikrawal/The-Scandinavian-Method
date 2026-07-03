/* eslint-disable no-multi-spaces */
/* eslint-disable import/order */
/* eslint-disable semi */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-trailing-spaces */

import React, { useState, useEffect } from "react";
import { useRouter } from "next/router"; // Import the useRouter hook
import StressBox from "../stress/StressBox";
import Video from "@/utils/elements/Video";
import ProgressBar from "./ProgressBar";
import Loader from "@/views/Loader";
import { Exercise2Interface } from "@/libs/interfaces";

const ExercisesDay = ({
  data,
  setMarkAsDonePayload,
  exerciseType
}: {
  data?: Exercise2Interface[];
  setMarkAsDonePayload?: (val: string) => void;
  exerciseType: string;
}) => {
  const router = useRouter(); // Use the useRouter hook
  const [exercises, setExercises] = useState<Exercise2Interface[]>([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const showCompleted = router.query.day !== undefined;

  useEffect(() => {
    if (data) {
      // Filter out completed days based on the URL parameter
      const filteredExercises = data
        .map((dayData) => ({
          ...dayData,
          exercise: dayData?.exercise?.filter(
            (ex) => showCompleted ? true : !ex.isComplete
          ) || []
        }))
        .filter((dayData) => dayData.exercise && dayData.exercise.length > 0);

      setExercises(filteredExercises);
      calculateProgress(data);
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [data, router.query.day]); // Add router.query.day to the dependency array

  const calculateProgress = (exercisesData: Exercise2Interface[]) => {
    const totalExercises = exercisesData.reduce(
      (acc, dayData) =>
        acc + (dayData && dayData.exercise ? dayData.exercise.length : 0),
      0
    );
    const completedExercises = exercisesData.reduce(
      (acc, dayData) =>
        acc +
        (dayData && dayData.exercise
          ? dayData.exercise.filter((ex) => ex.isComplete).length
          : 0),
      0
    );
    setProgress(
      totalExercises > 0 ? (completedExercises / totalExercises) * 100 : 0
    );
  };

  const handleMarkAsDone = async (payload: any) => {
    setLoading(true);
    if (setMarkAsDonePayload) {
      await setMarkAsDonePayload(payload);
    }

    setExercises((prevExercises) => {
      const updatedExercises = prevExercises
        .map((dayData) => {
          if (dayData.day === payload.day) {
            const updatedDayData = {
              ...dayData,
              exercise: dayData.exercise
                .map((ex) => {
                  if (ex._id === payload.exerciseId) {
                    return {
                      ...ex,
                      isComplete: payload.status
                    };
                  }
                  return ex;
                })
                .filter((ex) => showCompleted ? true : !ex.isComplete) // Filter out completed exercises if showCompleted is false
            };
            return updatedDayData;
          }
          return dayData;
        })
        .filter((dayData) => dayData.exercise && dayData.exercise.length > 0); // Filter out days with no exercises

      calculateProgress(updatedExercises);
      setLoading(false);
      return updatedExercises;
    });
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>

          {router.pathname.includes("dayexerciselist") ? null : <ProgressBar progress={progress} />}

          {/* <ProgressBar progress={progress} /> */}

          <div className="grid w-full grid-cols-1 gap-16 xl:gap-24">
            {exercises &&
              exercises.map((dayData, index: number) => {
                return (
                  <div key={index + 1}>
                    <div className="ml-40 mt-16">
                      <StressBox title={`${dayData.day} Exercise`}>
                        {dayData.exercise.map((val) => (
                          <div key={val._id} className="mx-20">
                            {val.video && <Video src={val.video} />}
                            <div className="mt-5 grid w-full grid-cols-1 gap-8">
                              <div className="w-full text-20 font-bold text-grey-dark sm:text-24 md:text-32">
                                {val.title}
                              </div>
                              <div className="w-full text-14 text-grey-med">
                                {val.description}
                              </div>
                              <div className="flex w-full items-center justify-start gap-8">
                                {val.tag?.map((tag: any, i: number) => {
                                  const tagName = tag?.title || tag;
                                  return (
                                    <div
                                      key={i}
                                      className="flex h-28 items-center rounded-4 bg-blue-light px-8 text-14 capitalize text-white"
                                    >
                                      {tagName}
                                    </div>
                                  );
                                })}
                              </div>
                              <div className="my-10">
                                <button
                                  className={`tr flex h-56 w-full items-center justify-center rounded-8 hover:text-white ${val.isComplete
                                      ? "border-2 border-grey-light text-grey-dark"
                                      : "bg-blue-dark text-white"
                                    } font-semibold hover:bg-blue`}
                                  onClick={() => {
                                    handleMarkAsDone({
                                      exerciseId: val._id,
                                      day: dayData.day,
                                      status: !val.isComplete,
                                      weekId: dayData.weekId,
                                      exerciseType: exerciseType
                                    });
                                  }}
                                >
                                  {val.isComplete
                                    ? "Mark as uncompleted"
                                    : "Mark as completed"}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </StressBox>
                    </div>
                  </div>
                );
              })}
          </div>
        </>
      )}
    </>
  );
};

export default ExercisesDay;


