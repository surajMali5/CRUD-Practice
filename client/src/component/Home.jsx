import React from "react";

const Home = () => {
  return (
    <div className="w-full min-h-[calc(100vh-60px)] bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto bg-white p-6 rounded-lg shadow-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Add New Book
        </h2>

        <table className="w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-3">Book Name</th>
              <th className="border p-3">Book Title</th>
              <th className="border p-3">Author</th>
              <th className="border p-3">Selling Price</th>
              <th className="border p-3">Publish Date</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-3">
                <input
                  type="text"
                  placeholder="Book Name"
                  className="w-full border rounded-md p-2"
                />
              </td>

              <td className="border p-3">
                <input
                  type="text"
                  placeholder="Book Title"
                  className="w-full border rounded-md p-2"
                />
              </td>

              <td className="border p-3">
                <input
                  type="text"
                  placeholder="Author"
                  className="w-full border rounded-md p-2"
                />
              </td>

              <td className="border p-3">
                <input
                  type="number"
                  placeholder="Selling Price"
                  className="w-full border rounded-md p-2"
                />
              </td>

              <td className="border p-3">
                <input
                  type="date"
                  className="w-full border rounded-md p-2"
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-md font-semibold"
          >
            Submit
          </button>
        </div>

      </div>
    </div>
  );
};

export default Home;