import React, {use, useState } from 'react';
import Container from './Container';
import Toggle_btns from './Toggle_btns';
import CountBox from './CountBox';
import Card from './Card';

const IssueManagement = ({fetchPromise}) => {
    const [toggleStatus, setToggleStatus]=useState("All")
const initialData=use(fetchPromise)
  const [data, setData] = useState(initialData);

  const filteredData =
    toggleStatus == "All"
      ? data
      : data.filter((element) => element.status == toggleStatus);

  // console.log({ toggleStatus, data });
  console.log(toggleStatus, filteredData);
  return (
<div>
  <CountBox data={data}></CountBox>

    <Container>
<Toggle_btns toggleStatus={toggleStatus} setToggleStatus={setToggleStatus}></Toggle_btns>
</Container>


        
 <Container>
        {filteredData.length == 0 ? (
          <h2 className="font-bold text-[35px] text-center mb-9 text-purple-500 text-shadow-2xs">
            No Data
          </h2>
        ) : (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {filteredData.map((issue, ind) => {
              // console.log(issue);
              return (
                <Card key={ind} issue={issue} data={data} setData={setData} />
              );
            })}
          </div>
        )}
      </Container>

</div>
);
};

export default IssueManagement;