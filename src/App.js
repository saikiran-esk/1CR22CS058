import { useState } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";

function App() {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [urls, setUrls] = useState([]);

  const handleShorten = () => {
    // Check limit
    if (urls.length >= 5) {
      alert("You can only add 5 URLs!");
      return;
    }

    // Check empty
    if (!url) {
      alert("Please enter a URL");
      return;
    }

    // Validate URL
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      alert("Invalid URL. Must start with http:// or https://");
      return;
    }

    // Add to list
    const newEntry = {
      url,
      validity: validity || "N/A",
      shortcode: shortcode || "auto",
    };
    setUrls([...urls, newEntry]);

    // Clear inputs
    setUrl("");
    setValidity("");
    setShortcode("");
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "30px" }}>
      <Typography variant="h4" gutterBottom align="center">
        URL Shortener
      </Typography>

      {/* URL input */}
      <TextField
        fullWidth
        label="Enter URL"
        variant="outlined"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        margin="normal"
      />

      {/* Validity input */}
      <TextField
        fullWidth
        label="Validity (minutes)"
        variant="outlined"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        margin="normal"
      />

      {/* Shortcode input */}
      <TextField
        fullWidth
        label="Custom Shortcode (optional)"
        variant="outlined"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        margin="normal"
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleShorten}
        style={{ marginTop: "15px" }}
      >
        Shorten
      </Button>

      {/* Table to show URLs */}
      {urls.length > 0 && (
        <Paper style={{ marginTop: "30px" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Original URL</TableCell>
                <TableCell>Validity (mins)</TableCell>
                <TableCell>Shortcode</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {urls.map((u, i) => (
                <TableRow key={i}>
                  <TableCell>{u.url}</TableCell>
                  <TableCell>{u.validity}</TableCell>
                  <TableCell>{u.shortcode}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Container>
  );
}

export default App;
