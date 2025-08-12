import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-center text-2xl font-bold my-4">For B</h2>
      <table className="table-auto w-full mt-4 border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 p-2 text-center">
              Resources
            </th>
            <th className="border border-gray-300 p-2 text-center">
              Table/Collection
            </th>
            <th className="border border-gray-300 p-2 text-center">Method</th>
            <th className="border border-gray-300 p-2 text-center">Link</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2" rowSpan={4}>
              Man
            </td>
            <td className="border border-gray-300 p-2" rowSpan={4}>
              talkTr
            </td>
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/talkTr_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/talkTr_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/talkTr_all"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/talkTr_all
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/talkTr_backup_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/talkTr_backup_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/talkTr_backup_delete
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2" rowSpan={7}>
              Machine
            </td>
            <td className="bg-rose-200 border border-gray-300 p-2" rowSpan={3}>
              safetyStat
            </td>
            <td className="border border-gray-300 p-2">post</td>
            <td className="border border-gray-300 p-2">
              https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStat_sheet_post
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">delete</td>
            <td className="border border-gray-300 p-2">
              https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStat_many_delete
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStat_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStat_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2" rowSpan={4}>
              prodTr
            </td>
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/prodTr_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/prodTr_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/prodTr_all"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/prodTr_all
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/prodTr_backup_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/prodTr_backup_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/prodTr_backup_delete
            </td>
          </tr>

          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2" rowSpan={8}>
              Others
            </td>
            <td className="border border-gray-300 p-2" rowSpan={4}>
              safetyStatTr
            </td>
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStatTr_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStatTr_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStatTr_all"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStatTr_all
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStatTr_backup_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStatTr_backup_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/safetyStatTr_backup_delete
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2" rowSpan={4}>
              visitorTr
            </td>
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/inTr_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/inTr_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">get</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/inTr_all"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/inTr_all
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              <a
                href="https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/inTr_backup_get"
                target="_blank"
                className="text-blue-600 hover:text-blue-800"
              >
                https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/inTr_backup_get
              </a>
            </td>
          </tr>
          <tr className="border border-gray-300">
            <td className="border border-gray-300 p-2">backup</td>
            <td className="border border-gray-300 p-2">
              https://us-east-1.aws.data.mongodb-api.com/app/scco-niaeq/endpoint/scco/inTr_backup_delete
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Home;
