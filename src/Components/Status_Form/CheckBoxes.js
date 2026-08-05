import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";

const CheckBoxes = ({ values, setFieldValue }) => {
  return (
    <FormGroup>
      <FormControlLabel
        control={
          <Checkbox
            checked={values.isInitial}
            onChange={(e) => setFieldValue("isInitial", e.target.checked)}
            name="isInitial"
          />
        }
        label="Is Initial"
      />

      <FormControlLabel
        control={
          <Checkbox
            checked={values.isFinal}
            onChange={(e) => setFieldValue("isFinal", e.target.checked)}
            name="isFinal"
            // value={values}
          />
        }
        label="Is Final"
      />
    </FormGroup>
  );
};
export default CheckBoxes;
