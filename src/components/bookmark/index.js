import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import { IconButton, Tooltip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { toggleBookmark } from "../../actions/listing.Action";

const BookmarkButton = ({ homeId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const auth = useSelector((state) => state.auth || {});
  const bookmarkIds = useSelector((state) => state.listing?.bookmarkIds || []);
  const token = localStorage.getItem("token");

  const isSaved = bookmarkIds.includes(String(homeId));

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!auth.authenticate && !token) {
      navigate("/login", { state: { from: location.pathname }, replace: true });
      return;
    }

    dispatch(toggleBookmark(homeId));
  };

  return (
    <Tooltip title={isSaved ? "Remove bookmark" : "Save property"}>
      <IconButton
        onClick={handleClick}
        size="small"
        aria-label={isSaved ? "Remove bookmark" : "Save property"}
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.92)",
          color: isSaved ? "#0284C7" : "#0F172A",
          border: "1px solid rgba(15, 23, 42, 0.08)",
          "&:hover": {
            bgcolor: "#FFFFFF",
            color: "#0284C7",
          },
        }}
      >
        {isSaved ? (
          <BookmarkIcon fontSize="small" />
        ) : (
          <BookmarkBorderIcon fontSize="small" />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default BookmarkButton;