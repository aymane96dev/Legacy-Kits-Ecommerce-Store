-- Seed data for Legacy Kits (PostgreSQL)
INSERT INTO products (slug, club, nation, season, type, era, badge_text, price_gbp, currency, condition, provenance, story, features, stock)
VALUES
  ('ac-milan-1988-89-home', 'AC Milan', 'Italy', '1988/89', 'Home', '1980s', 'European Cup', 295.00, 'GBP', 'Mint Vintage', 'Sourced from a private Milanese collection; verified Kappa stitched crest.', 'Worn during Arrigo Sacchi''s iconic European Cup triumph, culminating in the 4–0 final against Steaua Bucharest in Barcelona.', ARRAY['Kappa', 'Long Sleeve', 'Mediolanum Sponsor'], 1),
  ('brazil-1970-world-cup-home', 'Brazil', 'Brazil', '1970', 'Home', '1970s', 'World Cup', 450.00, 'GBP', 'Deadstock / NWT', 'Original 1970s Athleta cotton-blend issue with unworn tags.', 'The golden shirt of Pelé, Jairzinho, and Carlos Alberto from Mexico ''70—widely regarded as the finest international team ever assembled.', ARRAY['Athleta', 'Cotton Blend', 'Mexico 70'], 1),
  ('manchester-united-1992-94-home', 'Manchester United', 'England', '1992/94', 'Home', '1990s', 'Premier League', 210.00, 'GBP', 'Excellent', 'Authenticated Umbro lace-up collar with Sharp sponsor.', NULL, ARRAY['Umbro', 'Lace-Up Collar', 'Sharp'], 2),
  ('arsenal-1991-93-away', 'Arsenal', 'England', '1991/93', 'Away', '1990s', 'Bruised Banana', 320.00, 'GBP', 'Mint Vintage', 'Iconic Adidas bruised banana geometric print, verified period label.', 'Initially polarizing when launched in 1991, the bold yellow chevron shirt worn by Ian Wright and David Rocastle became a defining symbol of 1990s terrace culture.', ARRAY['Adidas', 'JVC Sponsor', 'Geometric'], 1),
  ('france-1998-world-cup-home', 'France', 'France', '1998', 'Home', '1990s', 'World Cup', 260.00, 'GBP', 'Match Issue', 'Player-issue Adidas Equipment template from France 98.', 'Inspired by France''s 1984 Euro winners, this chest-stripe design became immortal when Zinedine Zidane struck twice in the Stade de France final against Brazil.', ARRAY['Adidas', 'Zidane Era', 'Match Issue'], 1),
  ('real-madrid-2001-02-home', 'Real Madrid', 'Spain', '2001/02', 'Home', '2000s', 'Centenary', 195.00, 'GBP', 'Deadstock / NWT', 'Centenary season clean white Adidas kit, unworn with original tags.', 'A stripped-back sponsorless white canvas issued for Real Madrid''s 100th anniversary, worn on the night of Zidane''s unforgettable volley in Glasgow.', ARRAY['Adidas', 'Centenary', 'Climacool'], 2),
  ('netherlands-1988-euro-home', 'Netherlands', 'Netherlands', '1988', 'Home', '1980s', 'Euro 88', 380.00, 'GBP', 'Mint Vintage', 'Original Adidas 1988 European Championship geometric pattern.', 'Unmistakably tied to Marco van Basten''s impossible volley in Munich, this avant-garde Adidas pattern secured the Netherlands'' only major international trophy.', ARRAY['Adidas', 'Van Basten Era', 'Euro 88'], 1),
  ('juventus-1995-96-away', 'Juventus', 'Italy', '1995/96', 'Away', '1990s', 'Champions League', 240.00, 'GBP', 'Excellent', 'Blue & yellow Kappa star-shoulder design from the 1996 UCL triumph.', NULL, ARRAY['Kappa', 'Sony Sponsor', 'Star Shoulders'], 1),
  ('barcelona-1996-97-home', 'FC Barcelona', 'Spain', '1996/97', 'Home', '1990s', 'Cup Winners Cup', 225.00, 'GBP', 'Mint Vintage', 'Kappa jacquard weave with Meyba/Kappa era collar.', NULL, ARRAY['Kappa', 'Jacquard', 'Ronaldo 9'], 1),
  ('liverpool-1984-85-home', 'Liverpool', 'England', '1984/85', 'Home', '1980s', 'First Division', 275.00, 'GBP', 'Excellent', 'Umbro pinstripe Crown Paints home shirt, verified 1980s neck tag.', NULL, ARRAY['Umbro', 'Crown Paints', 'Pinstripe'], 1),
  ('argentina-1986-world-cup-away', 'Argentina', 'Argentina', '1986', 'Away', '1980s', 'World Cup', 420.00, 'GBP', 'Match Worn', 'Authenticated 1986 Le Coq Sportif away shirt.', 'Sourced from the quarter-final era in Mexico City, this lightweight cobalt away shirt is etched into football folklore alongside Diego Maradona''s Goal of the Century.', ARRAY['Le Coq Sportif', 'Mexico 86', 'Match Worn'], 1),
  ('inter-milan-1997-98-third', 'Inter Milan', 'Italy', '1997/98', 'Third', '1990s', 'UEFA Cup', 235.00, 'GBP', 'Mint Vintage', 'Umbro hooped Pirelli third kit worn in the 1998 UEFA Cup final.', 'Worn in Paris during Inter''s 3–0 victory over Lazio, highlighted by Ronaldo Nazário''s mesmerizing step-over and finish past Luca Marchegiani.', ARRAY['Umbro', 'Pirelli', 'Hooped'], 1),
  ('bayern-munich-1998-99-home', 'Bayern Munich', 'Germany', '1998/99', 'Home', '1990s', 'Bundesliga', 185.00, 'GBP', 'Excellent', 'Adidas Opel sponsor home shirt with classic navy/red block.', NULL, ARRAY['Adidas', 'Opel', 'Bundesliga'], 2),
  ('england-1990-world-cup-third', 'England', 'England', '1990', 'Third', '1990s', 'Italia 90', 250.00, 'GBP', 'Deadstock / NWT', 'Umbro Italia 90 sky blue geometric shirt, deadstock.', NULL, ARRAY['Umbro', 'Italia 90', 'Deadstock'], 1)
ON CONFLICT (slug) DO UPDATE SET
  story = EXCLUDED.story;

-- Seed product_images for products 1-14
INSERT INTO product_images (product_id, image_url, sort_order, is_primary)
VALUES
  (1, '/images/kits/milan-home-kit-88-89.jpeg', 0, TRUE),
  (2, '/images/kits/brazil-home-kit-1970.jpeg', 0, TRUE),
  (3, '/images/kits/manutd-home-kit-92-94.jpeg', 0, TRUE),
  (4, '/images/kits/arsenal-away-kit-91-93.jpeg', 0, TRUE),
  (5, '/images/kits/france-home-kit-98.jpeg', 0, TRUE),
  (6, '/images/kits/realmadrid-home-kit-01-02.jpeg', 0, TRUE),
  (7, '/images/kits/netherlands-home-kit-88.jpeg', 0, TRUE),
  (8, '/images/kits/juventus-away-kit-96-96.jpeg', 0, TRUE),
  (9, '/images/kits/barcelona-home-kit-96-97.jpeg', 0, TRUE),
  (10, '/images/kits/liverpool-home-kit-84-85.jpeg', 0, TRUE),
  (11, '/images/kits/argentina-away-kit-86.jpeg', 0, TRUE),
  (12, '/images/kits/intermilan-3rd-kit-97-98.jpeg', 0, TRUE),
  (13, '/images/kits/munich-home-kit-98-99.jpeg', 0, TRUE),
  (14, '/images/kits/england-3rd-kit-90.jpeg', 0, TRUE);
