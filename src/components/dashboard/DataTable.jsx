import React, { useState } from 'react';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  TableSortLabel,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Tooltip,
  Chip,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';

import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  MoreVert as MoreVertIcon,
  FilterList as FilterListIcon,
} from '@mui/icons-material';

const headCells = [
  {
    id: 'id',
    numeric: true,
    disablePadding: false,
    label: 'ID',
  },
  {
    id: 'name',
    numeric: false,
    disablePadding: true,
    label: 'Nombre',
  },
  {
    id: 'email',
    numeric: false,
    disablePadding: false,
    label: 'Email',
  },
  {
    id: 'status',
    numeric: false,
    disablePadding: false,
    label: 'Estado',
  },
  {
    id: 'date',
    numeric: false,
    disablePadding: false,
    label: 'Fecha',
  },
  {
    id: 'actions',
    numeric: false,
    disablePadding: false,
    label: 'Acciones',
  },
];

function EnhancedTableHead(props) {
  const {
    order,
    orderBy,
    onRequestSort,
  } = props;

  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={
              headCell.disablePadding
                ? 'none'
                : 'normal'
            }
            sortDirection={
              orderBy === headCell.id ? order : false
            }
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={
                orderBy === headCell.id
                  ? order
                  : 'asc'
              }
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

const DataTable = ({
  title = 'Transacciones Recientes',
  data = [],
  loading = false,
  rowsPerPage = 5,
  showActions = true,
}) => {
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState('date');
  const [page, setPage] = useState(0);
  const [rowsPerPageState, setRowsPerPageState] =
    useState(rowsPerPage);

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const tableData = Array.isArray(data) ? data : [];

  const handleRequestSort = (event, property) => {
    const isAsc =
      orderBy === property && order === 'asc';

    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPageState(
      parseInt(event.target.value, 10)
    );

    setPage(0);
  };

  const handleMenuClick = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Activo':
      case 'Completado':
        return 'success';

      case 'Pendiente':
        return 'warning';

      case 'Inactivo':
      case 'Cancelado':
        return 'error';

      default:
        return 'default';
    }
  };

  const compareValues = (a, b) => {
    const valueA = a?.[orderBy];
    const valueB = b?.[orderBy];

    if (orderBy === 'date') {
      const dateA = new Date(valueA).getTime();
      const dateB = new Date(valueB).getTime();

      if (Number.isNaN(dateA)) return 1;
      if (Number.isNaN(dateB)) return -1;

      return order === 'asc'
        ? dateA - dateB
        : dateB - dateA;
    }

    if (orderBy === 'id') {
      const numberA = Number(valueA) || 0;
      const numberB = Number(valueB) || 0;

      return order === 'asc'
        ? numberA - numberB
        : numberB - numberA;
    }

    // Ordenar texto
    const textA = String(valueA ?? '');
    const textB = String(valueB ?? '');

    return order === 'asc'
      ? textA.localeCompare(textB)
      : textB.localeCompare(textA);
  };

  const sortedData = [...tableData].sort(
    compareValues
  );

  const paginatedData = sortedData.slice(
    page * rowsPerPageState,
    page * rowsPerPageState + rowsPerPageState
  );

  const emptyRows =
    page > 0
      ? Math.max(
          0,
          (1 + page) * rowsPerPageState -
            tableData.length
        )
      : 0;

  return (
    <Paper
      sx={{
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <Toolbar>
        <Typography
          sx={{ flex: '1 1 100%' }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          {title}
        </Typography>

        <Tooltip title="Filtrar lista">
          <IconButton>
            <FilterListIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>

      <TableContainer>
        <Table
          sx={{ minWidth: 750 }}
          aria-labelledby="tableTitle"
          size="medium"
        >
          <EnhancedTableHead
            order={order}
            orderBy={orderBy}
            onRequestSort={handleRequestSort}
            rowCount={tableData.length}
          />

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Cargando datos...
                </TableCell>
              </TableRow>
            ) : paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No hay datos disponibles
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((row, index) => {
                const name = String(
                  row?.name ?? 'Sin nombre'
                );

                const email = String(
                  row?.email ?? 'Sin email'
                );

                const status = String(
                  row?.status ?? 'Sin estado'
                );

                const date = String(
                  row?.date ?? 'Sin fecha'
                );

                return (
                  <TableRow
                    hover
                    tabIndex={-1}
                    key={row?.id ?? index}
                  >
                    <TableCell
                      component="th"
                      scope="row"
                    >
                      {row?.id ?? '-'}
                    </TableCell>

                    <TableCell align="left">
                      <Box
                        display="flex"
                        alignItems="center"
                      >
                        <Avatar
                          sx={{
                            mr: 2,
                            bgcolor: 'primary.main',
                          }}
                        >
                          {name.charAt(0).toUpperCase()}
                        </Avatar>

                        {name}
                      </Box>
                    </TableCell>

                    <TableCell align="left">
                      {email}
                    </TableCell>

                    <TableCell align="left">
                      <Chip
                        label={status}
                        color={getStatusColor(status)}
                        size="small"
                      />
                    </TableCell>

                    <TableCell align="left">
                      {date}
                    </TableCell>

                    {showActions && (
                      <TableCell align="left">
                        <IconButton
                          size="small"
                          aria-label="more"
                          aria-controls={
                            anchorEl
                              ? 'long-menu'
                              : undefined
                          }
                          aria-haspopup="true"
                          onClick={(event) =>
                            handleMenuClick(
                              event,
                              row
                            )
                          }
                        >
                          <MoreVertIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })
            )}

            {emptyRows > 0 && (
              <TableRow
                style={{
                  height: 53 * emptyRows,
                }}
              >
                <TableCell colSpan={6} />
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={tableData.length}
        rowsPerPage={rowsPerPageState}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={
          handleChangeRowsPerPage
        }
      />

      <Menu
        id="long-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <EditIcon
            fontSize="small"
            sx={{ mr: 1 }}
          />
          Editar
        </MenuItem>

        <MenuItem onClick={handleMenuClose}>
          <DeleteIcon
            fontSize="small"
            sx={{ mr: 1 }}
          />
          Eliminar
        </MenuItem>
      </Menu>
    </Paper>
  );
};

export default DataTable;