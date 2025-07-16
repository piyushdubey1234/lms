import React from "react";
import {
  Table,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@material-ui/core";
//import { Button } from "../../../../components/Wrappers";
import moment from 'moment';


export default function TableComponent(props) {
  let {data,offset,/*onRowClick,onDeleteClick,onDisable*/}=props;
  var keys = Object.keys(data[0]).map(i => i.toUpperCase());
  keys.shift(); // delete "id" key

  return (
    <Table className="mb-0">
      <TableHead>
        <TableRow>
          <TableCell >S. NO.</TableCell>
          <TableCell >Email</TableCell>
          <TableCell >vorname</TableCell>
          <TableCell >name</TableCell>
          <TableCell >referrer_id</TableCell>
          <TableCell >SIGNATURE</TableCell>
          <TableCell >DATE</TableCell>
          {/* <TableCell >RATING</TableCell> */}
          {/* <TableCell >ACTION</TableCell> */}
        </TableRow>
      </TableHead>
      <TableBody>
        {
          data.map((tempdata, index) => (
            <TableRow key={index}>
              <TableCell className="pl-3 fw-normal">{offset + index + 1}</TableCell>
              <TableCell>{tempdata.email}</TableCell>
              <TableCell>{tempdata.vorname}</TableCell>
              <TableCell>{tempdata.name}</TableCell>
              <TableCell>{tempdata.referrer_id}</TableCell>
              <TableCell>{tempdata.signature}</TableCell>
              <TableCell>{moment(new Date(parseInt(tempdata.createdAt))).utcOffset("+05:30").format("YYYY-MM-DD")}</TableCell>
              {/* <TableCell>{tempdata.rating}</TableCell> */}
              {/* <TableCell>
                <Button
                  color="success"
                  size="small"
                  className="px-2"
                  variant="contained"
                  style={{marginRight:'5px'}}
                  onClick={()=>onRowClick(tempdata)}
                >
                More Details..
              </Button>

              <Button
                  color={tempdata.status?"warning":"primary"}
                  size="small"
                  className="px-2"
                  variant="contained"
                  style={{marginRight:'5px'}}
                  onClick={()=>onDisable(tempdata)}
                >
                {tempdata.status?'Disable':'Enable'}
              </Button>
              <Button
                  color="secondary"
                  size="small"
                  className="px-2"
                  variant="contained"
                  style={{marginRight:'5px'}}
                  onClick={()=>onDeleteClick(tempdata)}
                >
                Delete
              </Button>
              </TableCell> */}
            </TableRow>
          ))
        }
      </TableBody>
    </Table>
  );
}
