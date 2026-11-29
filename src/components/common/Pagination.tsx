import React from 'react';

interface PaginationProps {
  totalPages: number;
  setPaginationValue: (page: any) => void;
  currentPage:number;
}

const Pagination: React.FC<PaginationProps> = ({ totalPages, setPaginationValue,currentPage }) => {
  const handlePageClick = (page: number) => {
    setPaginationValue(page);
    window.scrollTo({
      top: 0,
      left: 100,
      behavior: "smooth",
    });
  };

  const handleArrowClick = (direction: 'left' | 'right') => {
    setPaginationValue((prevPage:any) => {
      if (direction === 'left') {
        return Math.max(prevPage - 1, 1);
      } else {
        return Math.min(prevPage + 1, totalPages);
      }
    });
    window.scrollTo({
      top: 0,
      left: 100,
      behavior: "smooth",
    });
  };

  return (
   <nav className="table-responsive p-2 overflow-hidden">
    {totalPages > 1 ? <ul className="default-pagination pagination lab-ul">
      <li>
        <a onClick={() => handleArrowClick('left')}>
          <img src="/icons/arrow-left-fill.svg" alt="Left Arrow Icon" />
        </a>
      </li>
      {Array.from({ length: totalPages }, (_, index) => (
        <li className="page-item" key={index + 1}>
          <a onClick={() => handlePageClick(index + 1)}   className={index + 1 === currentPage ? 'active ' : ''}>
            {String(index + 1).padStart(2, '0')}
          </a>
        </li>
      ))}
      <li className="right-icon">
        <a  onClick={() => handleArrowClick('right')}>
          <img src="/icons/arrow-right-fill.svg" alt="Right Arrow Icon" />
        </a>
      </li>
    </ul>
        : <></>}
    </nav>
  );
};

export default Pagination;
