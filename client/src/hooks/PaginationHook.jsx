import { useState, useEffect } from "react";

const UsePagination = (items, itemsPerPage = 7) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const currentPage = Math.min(page, Math.max(1, totalPages));

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const currentItems = items.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setPage(page);
    }
  };

  return { currentItems, totalPages, currentPage, goToPage };
};

export default UsePagination;
