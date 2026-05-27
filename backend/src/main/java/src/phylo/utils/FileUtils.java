package src.phylo.utils;

import src.phylo.Vars;
import src.phylo.entities.User;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Comparator;

public class FileUtils
{
        public static boolean CreateUserDirectory(String username) throws IOException
        {
                Path p = Paths.get(Vars.PHYLO_DIR + "/" + username);
                Files.createDirectories(p);
                return true;
        }

        public static boolean DeleteUserDirectory(String username) throws IOException
        {
                Path p = Paths.get(Vars.PHYLO_DIR + "/" + username);
                Files.walk(p)
                        .sorted(Comparator.reverseOrder())
                        .forEach(p2 -> p2.toFile().delete());
                return true;
        }

        public static boolean CreateWritingDirectoryAndFile(String username, String writingName) throws IOException
        {
                Path p = Paths.get(Vars.PHYLO_DIR + "/" + username + "/" + writingName);
                Files.createDirectories(p);
                Path filePath = p.resolve(Vars.MD_FILE_NAME);
                Files.createFile(filePath);
                return true;
        }

        public static boolean DeleteWritingDirectory(String username, String writingName) throws IOException
        {
                Path p = Paths.get(Vars.PHYLO_DIR + "/" + username + "/" + writingName);
                try
                {
                        if (Files.exists(p))
                        {
                                Files.walk(p)
                                        .sorted(Comparator.reverseOrder())
                                        .forEach(path ->
                                        {
                                                try
                                                {
                                                        Files.deleteIfExists(path);
                                                } catch (IOException e)
                                                {
                                                        e.printStackTrace();
                                                }
                                        });
                                return true;
                        }
                        return false;
                } catch (IOException e)
                {
                        e.printStackTrace();
                        return false;
                }
        }

        public static String ReadWriting(User user, String name)
        {
                try
                {
                        Path filePath = Paths.get(Vars.PHYLO_DIR + "/" + user.getUsername() + "/" + name + "/" + Vars.MD_FILE_NAME);

                        if (Files.exists(filePath))
                        {
                                return Files.readString(filePath);
                        } else
                        {
                                System.err.println("Writing file not found: " + filePath);
                                return ""; // Return empty string instead of null
                        }
                } catch (IOException e)
                {
                        System.err.println("Error reading writing file: " + e.getMessage());
                        e.printStackTrace();
                        return "";
                }
        }

        public static boolean WriteWriting(User user, String name, String content) throws IOException
        {
                Path filePath = Paths.get(Vars.PHYLO_DIR + "/" + user.getUsername() + "/" + name + "/" + Vars.MD_FILE_NAME);
                if (!Files.exists(filePath))
                {
                        return false;
                }
                Files.writeString(filePath, content);
                return true;
        }
}
