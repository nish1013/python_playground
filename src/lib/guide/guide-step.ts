export type GuideStep = {
  id: string;
  part: string;
  title: string;
  prose: string;
  background: string | null;
  typescript: string | null;
  code: string;
  expected_stdout: string;
  expect_error: boolean;
  try_this: string | null;
};
