import { onAuthStateChanged, signOut } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { auth } from "../firebase";

const AuthDetails = () => {
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    const listen = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthUser(user);
      } else {
        setAuthUser(null);
      }
    });

    return () => {
      listen();
    };
  }, []);

  const userSignOut = () => {
    signOut(auth)
      .then(() => {
        console.log("sign out successful");
      })
      .catch((error) => console.log(error));
  };

  return (
    <div>
      {authUser ? (
        <>
          <div
            className=" max-w-sm mx-auto bg-green-100 text-green-600 px-3 py-2 rounded      mb-8"
            role="alert"
          >
            <div className="flex">
              <div className="py-1">
                <svg
                  className="inline w-3 h-3 shrink-0 fill-current mr-2"
                  viewBox="0 0 12 12"
                >
                  <path d="M10.28 1.28L3.989 7.575 1.695 5.28A1 1 0 00.28 6.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 1.28z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm">{`Signed In as ${authUser.email}`}</p>
                <p className="text-sm">Make sure you know you are aware.</p>
              </div>
              <button
                onClick={userSignOut}
                className="btn bg-gray-500 hover:bg-gray-600 text-white ml-3"
              >
                Sign out
              </button>
            </div>
          </div>
          {/* <p>{`Signed In as ${authUser.email}`}</p> */}
          {/* <button onClick={userSignOut}>Sign Out</button> */}
          {/* <button
            onClick={userSignOut}
            className="btn text-white bg-red-600 hover:bg-red-700 w-full"
          >
            Sign out
          </button> */}
          <div className="max-w-sm mx-auto mb-8">
            <div className="">
              <button
                onClick={userSignOut}
                className="btn bg-indigo-500 hover:bg-indigo-600 text-white ml-3"
              >
                Sign out
              </button>
            </div>
          </div>
        </>
      ) : (
        <p></p>
      )}
    </div>
  );
};

export default AuthDetails;
