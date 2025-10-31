import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ReadUser = () => {
  const { id } = useParams();
  const [userData, setUserData] = useState([]);
  const fetchSingleUser = async () => {
    const res = await axios.get(`http://localhost:5000/read/${id}`);
    console.log(res);
    setUserData(res.data);
  };
  useEffect(() => {
    fetchSingleUser();
  }, []);
  return (
    <div className="w-2/3 mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-yellow-500">
          <h2 className="text-2xl font-bold text-white text-center">User Details</h2>
        </div>
        <table className="w-full text-lg">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th scope="col" className="px-6 py-4 text-sm font-medium text-gray-900">
                SN.
              </th>
              <th scope="col" className="px-6 py-4 text-sm font-medium text-gray-900">
                Name
              </th>
              <th scope="col" className="px-6 py-4 text-sm font-medium text-gray-900">
                Email
              </th>
              <th scope="col" className="px-6 py-4 text-sm font-medium text-gray-900">
                Password
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr className="hover:bg-gray-50 transition duration-150">
              <td className="px-6 py-4 text-sm text-gray-900 text-center">
                1
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 text-center font-medium">
                {userData.name}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 text-center">
                {userData.email}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 text-center">
                {userData.password}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReadUser;
