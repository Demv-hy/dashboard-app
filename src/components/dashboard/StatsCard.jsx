import React from 'react';

import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';

import {
  People,
  ShoppingCart,
  AttachMoney,
  TrendingUp,
} from '@mui/icons-material';

const iconMap = {
  people: <People />,
  shopping_cart: <ShoppingCart />,
  attach_money: <AttachMoney />,
  trending_up: <TrendingUp />,
};

const StatsCard = ({
  title = 'Estadística',
  value = 0,
  loading = false,
  icon = 'trending_up',
}) => {
  const selectedIcon =
    iconMap[icon] || <TrendingUp />;

  return (
    <Card
      sx={{
        height: '100%',
      }}
    >
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              color="text.secondary"
              gutterBottom
              variant="h6"
            >
              {title}
            </Typography>

            {loading ? (
              <CircularProgress size={24} />
            ) : (
              <Typography
                variant="h4"
                component="div"
                fontWeight="bold"
              >
                {value}
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
              color: 'primary.main',
              opacity: 0.5,
            }}
          >
            {selectedIcon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;